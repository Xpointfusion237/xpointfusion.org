import { useEffect, useRef, useState } from "react";
import { Globe2, Mic, Send, Volume2, Trash2, X, Copy, Pencil, RefreshCw, Maximize2 } from "lucide-react";

export default function LhoAI({ onClose, expanded = false, onExpand }) {
  const [messages, setMessages] = useState(() => {
    try { return JSON.parse(localStorage.getItem("xpf-lho-ai-history") || "[]"); }
    catch { return []; }
  });
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState("fr-FR");
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => { localStorage.setItem("xpf-lho-ai-history", JSON.stringify(messages.slice(-40))); }, [messages]);
  useEffect(() => {
    setVoiceSupported(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
  }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, sending]);
  useEffect(() => () => {
    recognitionRef.current?.stop();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  async function requestAnswer(history) {
    setSending(true);
    setVoiceError("");
    try {
      const response = await fetch("/api/lho-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Impossible de joindre Lhou AI.");
      setMessages(current => [...current, { role: "assistant", content: data.answer, id: Date.now() + 1 }]);
    } catch (error) {
      setMessages(current => [...current, { role: "assistant", content: error.message || "Une erreur est survenue.", error: true, id: Date.now() + 1 }]);
    } finally { setSending(false); }
  }

  async function sendMessage() {
    const content = draft.trim();
    if (!content || sending) return;
    const next = [...messages, { role: "user", content, id: Date.now() }];
    setMessages(next);
    setDraft("");
    await requestAnswer(next);
  }

  async function retryMessage(errorIndex) {
    if (sending) return;
    const userIndex = messages.slice(0, errorIndex).findLastIndex(message => message.role === "user");
    if (userIndex < 0) return;
    const history = messages.slice(0, userIndex + 1);
    setMessages(history);
    await requestAnswer(history);
  }

  function editMessage(index) {
    const message = messages[index];
    if (!message || message.role !== "user" || sending) return;
    setDraft(message.content);
    setMessages(messages.slice(0, index));
    setVoiceError("");
  }

  async function copyMessage(content) {
    try {
      await navigator.clipboard.writeText(content);
      setVoiceError("Message copié.");
      window.setTimeout(() => setVoiceError(""), 1800);
    } catch {
      setVoiceError("La copie n’est pas autorisée par ce navigateur.");
    }
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError("La dictée vocale n’est pas prise en charge par ce navigateur.");
      return;
    }
    setVoiceError("");
    recognitionRef.current?.stop();
    const recognition = new SpeechRecognition();
    recognition.lang = voiceLanguage;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onresult = event => {
      setDraft(Array.from(event.results).map(result => result[0].transcript).join(""));
    };
    recognition.onerror = event => {
      setVoiceError(event.error === "not-allowed" ? "Autorisez le microphone dans les paramètres du navigateur." : "La dictée vocale a échoué. Utilisez le clavier.");
    };
    recognition.onend = () => { recognitionRef.current = null; setListening(false); };
    recognitionRef.current = recognition;
    try { recognition.start(); setListening(true); }
    catch { setVoiceError("Le microphone est déjà en cours d’utilisation."); }
  }

  function readAloud(content) {
    if (!("speechSynthesis" in window)) {
      setVoiceError("La lecture vocale n’est pas disponible dans ce navigateur.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = /[\u0600-\u06FF]/.test(content) ? "ar-SA" : "fr-FR";
    window.speechSynthesis.speak(utterance);
  }

  function clearHistory() {
    setMessages([]);
    localStorage.removeItem("xpf-lho-ai-history");
    setVoiceError("");
  }

  return <div className={expanded ? "lho-chat-overlay is-expanded" : "lho-chat-overlay is-compact"} role="dialog" aria-modal={expanded} aria-labelledby="lho-chat-title">
    <section className={expanded ? "lho-chat-window is-expanded" : "lho-chat-window is-compact"}>
      <header className="lho-chat-header">
        <div className="lho-chat-brand"><span className="lho-chat-avatar"><Globe2 size={22} /></span><div><strong id="lho-chat-title">Lhou AI</strong><small>Assistant numérique · Multilingue</small></div></div>
        <div className="lho-chat-header-actions">
          <button type="button" onClick={clearHistory} aria-label="Effacer la conversation" title="Effacer la conversation"><Trash2 size={17} /></button>
          {!expanded && <button type="button" onClick={onExpand} aria-label="Agrandir Lhou AI" title="Agrandir"><Maximize2 size={17} /></button>}
          <button type="button" onClick={onClose} aria-label="Fermer Lhou AI"><X size={20} /></button>
        </div>
      </header>
      <div className="lho-chat-messages" aria-live="polite">
        {messages.length === 0 && <div className="lho-chat-welcome">
          <span><Globe2 size={30} /></span><h3>Que puis-je faire pour vous ?</h3>
          <p>Posez une question, demandez une explication, une traduction ou de l’aide technique. Réponse dans la langue de votre message.</p>
          <div className="lho-chat-suggestions">
            <button type="button" onClick={() => setDraft("Aide-moi à sécuriser mon téléphone.")}>Sécuriser mon téléphone</button>
            <button type="button" onClick={() => setDraft("Explique-moi le machine learning simplement.")}>Comprendre le machine learning</button>
          </div>
        </div>}
        {messages.map((message, index) => <article className={message.role === "user" ? "lho-chat-message user" : message.error ? "lho-chat-message assistant error" : "lho-chat-message assistant"} key={message.id || index}>
          <p>{message.content}</p>
          <div className="lho-message-actions">
            <button type="button" onClick={() => copyMessage(message.content)} title="Copier" aria-label="Copier le message"><Copy size={14} /> Copier</button>
            {message.role === "user" && <button type="button" onClick={() => editMessage(index)} disabled={sending} title="Modifier" aria-label="Modifier le message"><Pencil size={14} /> Modifier</button>}
            {message.role === "assistant" && !message.error && <button type="button" onClick={() => readAloud(message.content)}><Volume2 size={14} /> Écouter</button>}
            {message.role === "assistant" && message.error && <button type="button" onClick={() => retryMessage(index)} disabled={sending}><RefreshCw size={14} /> Réessayer</button>}
          </div>
        </article>)}
        {sending && <div className="lho-chat-message assistant lho-chat-loading"><span></span><span></span><span></span><small>Lhou AI rédige une réponse…</small></div>}
        <div ref={bottomRef} />
      </div>
      <div className="lho-chat-compose">
        <div className="lho-voice-settings"><label htmlFor="lho-voice-language">Langue du microphone</label><select id="lho-voice-language" value={voiceLanguage} onChange={event => setVoiceLanguage(event.target.value)} disabled={listening}><option value="fr-FR">Français</option><option value="en-US">English</option><option value="ar-SA">العربية</option></select></div>
        {voiceError && <p className="lho-chat-notice" role="status">{voiceError}</p>}
        <form onSubmit={event => { event.preventDefault(); sendMessage(); }}>
          <button className="lho-mic-button" type="button" onClick={startVoiceInput} disabled={!voiceSupported} aria-label="Dicter un message" title={listening ? "Écoute en cours" : voiceSupported ? "Dicter un message" : "Dictée non prise en charge"}><Mic size={19} />{listening && <span className="lho-mic-live" />}</button>
          <textarea value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder="Écrivez votre message…" rows={1} aria-label="Votre message" />
          <button className="lho-send-button" type="submit" disabled={!draft.trim() || sending} aria-label="Envoyer le message"><Send size={18} /></button>
        </form>
        <small className="lho-chat-privacy">Historique conservé sur cet appareil. Évitez de saisir des mots de passe ou données confidentielles.</small>
      </div>
    </section>
  </div>;
}
