export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Lhou AI n’est pas encore activé. La variable OPENAI_API_KEY doit être configurée dans les paramètres du projet Vercel."
    });
  }

  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const safeMessages = messages
    .filter(message =>
      message &&
      ["user", "assistant"].includes(message.role) &&
      typeof message.content === "string"
    )
    .slice(-12)
    .map(message => ({
      role: message.role,
      content: message.content.slice(0, 6000)
    }));

  if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
    return res.status(400).json({ error: "Écrivez un message avant l’envoi." });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.5,
        max_tokens: 900,
        messages: [
          {
            role: "system",
            content: "Tu es Lhou AI, l’assistant numérique de XPointFusion.org. Réponds dans la même langue que le dernier message de l’utilisateur. Si la personne écrit en français, réponds en français ; si elle écrit en arabe, réponds en arabe ; adapte-toi de la même façon aux autres langues. Sois précis, pédagogique et honnête. N’invente jamais de faits, de vérifications ou d’actions. Pour les demandes techniques, explique clairement les étapes et signale les risques. Ne demande jamais de mots de passe, codes bancaires ou clés secrètes. Si une information est incertaine ou nécessite des données en direct, dis-le explicitement."
          },
          ...safeMessages
        ]
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Lhou AI provider error:", data?.error?.message || response.status);
      return res.status(502).json({ error: "Le service IA n’a pas pu traiter la demande. Réessayez plus tard." });
    }

    const answer = data?.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return res.status(502).json({ error: "Le service IA a renvoyé une réponse vide." });
    }

    return res.status(200).json({ answer });
  } catch (error) {
    console.error("Lhou AI request failed:", error);
    return res.status(500).json({ error: "Une erreur technique empêche actuellement Lhou AI de répondre." });
  }
}
