export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Lhou AI n’est pas encore activé. La variable GEMINI_API_KEY doit être configurée dans les paramètres du projet Vercel."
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
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content.slice(0, 6000) }]
    }));

  if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
    return res.status(400).json({ error: "Écrivez un message avant l’envoi." });
  }

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "Tu es Lhou AI, l’assistant numérique de XPointFusion.org. Réponds dans la même langue que le dernier message de l’utilisateur. Si la personne écrit en français, réponds en français ; si elle écrit en arabe, réponds en arabe ; adapte-toi de la même façon aux autres langues. Sois précis, pédagogique et honnête. N’invente jamais de faits, de vérifications ou d’actions. Pour les demandes techniques, explique clairement les étapes et signale les risques. Ne demande jamais de mots de passe, codes bancaires ou clés secrètes. Si une information est incertaine ou nécessite des données en direct, dis-le explicitement."
            }]
          },
          contents: safeMessages,
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 900
          }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      console.error("Lhou AI Gemini error:", response.status, data?.error?.status || data?.error?.message || "Unknown provider error");
      return res.status(502).json({
        error: "Le service IA n’a pas pu traiter la demande. Réessayez plus tard."
      });
    }

    const answer = data?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!answer) {
      console.error("Lhou AI Gemini returned no text:", data?.promptFeedback?.blockReason || "Empty candidate");
      return res.status(502).json({ error: "Le service IA a renvoyé une réponse vide." });
    }

    return res.status(200).json({ answer });
  } catch (error) {
    console.error("Lhou AI request failed:", error?.message || error);
    return res.status(500).json({
      error: "Une erreur technique empêche actuellement Lhou AI de répondre."
    });
  }
}
