export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(501).json({ error: 'GEMINI_API_KEY tanımlı değil.' });
  }

  try {
    const { text, voiceName = 'Puck', stylePrompt = 'Canlı, doğal ve samimi bir Türkçe tombala sunucusu gibi oku' } = req.body || {};
    if (!text) {
      return res.status(400).json({ error: 'Metin gerekli.' });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${stylePrompt}: ${text}` }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName }
            }
          }
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: errText });
    }

    const data = await response.json();
    const part = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!part?.data) {
      return res.status(502).json({ error: 'Ses verisi alınamadı.' });
    }

    return res.status(200).json({
      audioBase64: part.data,
      mimeType: part.mimeType || 'audio/pcm;rate=24000'
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
