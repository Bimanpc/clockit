import express from 'express';
import fetch from 'node-fetch';

const app = express();
app.use(express.json());

app.post('/api/ai', async (req, res) => {
  const { prompt } = req.body;
  // Replace with your provider call. Example: OpenAI responses API
  const r = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      input: prompt,
      temperature: 0.3,
      max_output_tokens: 600
    })
  });
  if (!r.ok) {
    const err = await r.text();
    return res.status(500).json({ error: err });
  }
  const data = await r.json();
  const text = data.output?.[0]?.content?.[0]?.text || data.choices?.[0]?.message?.content || '';
  res.json({ text });
});

app.listen(3000, () => console.log('AI backend on http://localhost:3000'));
