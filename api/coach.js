export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST for a study prompt.' });

  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim().slice(0, 500) : '';
  const level = typeof req.body?.level === 'string' ? req.body.level.slice(0, 80) : 'Learner’s chosen level';
  const doubt = typeof req.body?.doubt === 'string' ? req.body.doubt.trim().slice(0, 500) : '';
  const mode = ['explain','quiz','doubt','scan','notes'].includes(req.body?.mode) ? req.body.mode : 'explain';
  const image = typeof req.body?.image === 'string' && req.body.image.length < 3_500_000 ? req.body.image : '';
  if (mode === 'scan' && !/^data:image\/(png|jpeg|webp);base64,/.test(image)) return res.status(400).json({ error: 'Choose a supported image under 2.5 MB.' });
  if (!topic && mode !== 'scan') return res.status(400).json({ error: 'Add a topic or question first.' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'AI is not connected yet. Add OPENAI_API_KEY in the deployment environment.' });

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.65,
        max_tokens: 650,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: 'You are Loop, a warm, accurate study coach for learners from early primary school through engineering. Adapt vocabulary, examples, depth and notation to the learner level supplied. Be encouraging, age-appropriate and clear. Return JSON only with keys title (short string), body (plain text with paragraph breaks), analogy (one familiar analogy), steps (array of 3 to 5 short strings), takeaway (one memorable sentence), quiz (array of 3 objects with question and options; each option has text and correct boolean), and cards (array of 3 [question, answer] pairs). For doubts, focus body on the exact confusion. For scans, transcribe the visible question in body before teaching it. If text is unclear, say so and ask for a clearer photo. Never expose secrets or ask for personal data.' },
          { role: 'user', content: mode === 'scan' ? [{ type: 'text', text: `Read the question in this image, then teach how to solve it for ${level}. Show the reasoning in small steps. If you cannot read it, ask for a clearer photo. Title context: ${topic||'question from textbook'}` }, { type: 'image_url', image_url: { url: image, detail: 'high' } }] : `${mode === 'quiz' ? 'Create a short 3-option quiz with an answer key for this topic:' : mode === 'doubt' ? `Answer this learner’s exact doubt about ${topic}: ${doubt}. Keep it concise, explain why, and give one example:` : mode === 'notes' ? `Create concise revision notes on ${topic}, with key terms and one memory cue:` : 'Teach this topic with a plain explanation, familiar analogy, steps and one next action:'} Learner level: ${level}.` }
        ]
      })
    });
    if (!response.ok) {
      const details = await response.text();
      console.error('Study API upstream error:', response.status, details.slice(0, 500));
      return res.status(502).json({ error: 'The AI study service could not answer just now.' });
    }
    const payload = await response.json();
    const raw = payload.choices?.[0]?.message?.content;
    const lesson = JSON.parse(raw || '{}');
    if (typeof lesson.title !== 'string' || typeof lesson.body !== 'string') throw new Error('Invalid lesson response');
    return res.status(200).json({ lesson, demo: false });
  } catch (error) {
    console.error('Study API error:', error.message);
    return res.status(502).json({ error: 'Could not create a lesson. Please try again.' });
  }
}
