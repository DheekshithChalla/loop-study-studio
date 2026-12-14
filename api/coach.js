export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const body = req.body || {};
  const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 500) : "";
  const doubt = typeof body.doubt === "string" ? body.doubt.trim().slice(0, 500) : "";
  const level = typeof body.level === "string" ? body.level.slice(0, 80) : "Learner’s chosen level";
  const mode = ["explain", "quiz", "doubt", "notes", "scan"].includes(body.mode) ? body.mode : "explain";
  const image = typeof body.image === "string" && body.image.length < 3500000 ? body.image : "";
  if (mode === "scan" && !/^data:image\/(png|jpeg|webp);base64,/.test(image)) return res.status(400).json({ error: "Choose a supported photo under 2.5 MB." });
  if (!topic && mode !== "scan") return res.status(400).json({ error: "Add a topic first." });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "AI is not connected yet. Add OPENAI_API_KEY to the server environment." });
  const system = "You are Loop, an accurate, warm study coach for learners from early primary school through engineering. Match vocabulary, examples, depth and notation to the learner level. Return JSON only with title, body (plain text), analogy, steps (3–5 short strings), takeaway, quiz (3 questions; each has question and options; each option has text and correct boolean), and cards (3 [question, answer] pairs). For doubts, answer the exact confusion. For scans, transcribe the visible question first, then teach it; if unreadable, ask for a clearer photo. Never ask for personal data.";
  let prompt = mode === "quiz" ? "Create a short 3-option quiz about " + topic : mode === "doubt" ? "Answer this exact learner doubt about " + topic + ": " + doubt : mode === "notes" ? "Make concise revision notes about " + topic : mode === "scan" ? "Read the question in the image and explain how to solve it for " + level : "Teach this topic with a plain explanation, familiar analogy, small steps and one next action: " + topic;
  prompt += " Learner level: " + level + ".";
  const content = mode === "scan" ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: image, detail: "high" } }] : prompt;
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + process.env.OPENAI_API_KEY }, body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", temperature: 0.55, max_tokens: 900, response_format: { type: "json_object" }, messages: [{ role: "system", content: system }, { role: "user", content }] }) });
    if (!response.ok) { console.error("AI upstream status", response.status); return res.status(502).json({ error: "The AI service could not answer just now." }); }
    const data = await response.json();
    const lesson = JSON.parse(data.choices?.[0]?.message?.content || "{}");
    if (typeof lesson.title !== "string" || typeof lesson.body !== "string") throw new Error("Invalid lesson response");
    return res.status(200).json({ lesson });
  } catch (error) { console.error("Study API error", error.message); return res.status(502).json({ error: "Could not create a lesson. Please try again." }); }
}
