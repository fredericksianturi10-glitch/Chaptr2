// Meneruskan permintaan AI ke Claude API. Hanya bisa dipakai setelah memasukkan kata sandi aplikasi.
// API key tersimpan di Vercel dan tidak pernah dikirim ke browser.
import crypto from 'node:crypto';
function validToken(token, pw) {
  const [exp, sig] = String(token || '').split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = crypto.createHmac('sha256', pw).update(String(exp)).digest('hex');
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { APP_PASSWORD, ANTHROPIC_API_KEY } = process.env;
  if (!APP_PASSWORD || !ANTHROPIC_API_KEY) return res.status(500).json({ error: 'APP_PASSWORD atau ANTHROPIC_API_KEY belum diisi di Vercel' });
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!validToken(token, APP_PASSWORD)) return res.status(401).json({ error: 'Sesi habis, masukkan kata sandi lagi' });

  const { messages, tier } = req.body || {};
  if (!Array.isArray(messages) || !messages.length) return res.status(400).json({ error: 'Permintaan kosong' });
  if (JSON.stringify(messages).length > 400000) return res.status(413).json({ error: 'Teks terlalu panjang' });
  const model = {
    quick: process.env.CLAUDE_MODEL_QUICK || 'claude-haiku-5-5',
    complex: process.env.CLAUDE_MODEL_COMPLEX || 'claude-opus-5-5',
  }[tier] || process.env.CLAUDE_MODEL || 'claude-sonnet-5-5';
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: 8000, messages: messages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content) })) }),
    });
    const j = await r.json();
    if (!r.ok) return res.status(r.status === 429 ? 429 : 502).json({ error: j?.error?.message || 'Gagal memanggil Claude' });
    return res.status(200).json({ text: (j.content || []).filter(c => c.type === 'text').map(c => c.text).join(''), stop: j.stop_reason });
  } catch (e) {
    return res.status(502).json({ error: 'Tidak bisa menghubungi Claude API' });
  }
}
