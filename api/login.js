// Memeriksa kata sandi aplikasi (APP_PASSWORD) dan memberi token masuk 180 hari.
import crypto from 'node:crypto';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const pw = process.env.APP_PASSWORD;
  if (!pw) return res.status(500).json({ error: 'APP_PASSWORD belum diisi di pengaturan Vercel' });
  const { password } = req.body || {};
  await new Promise(r => setTimeout(r, 500)); // memperlambat tebakan kata sandi
  const a = Buffer.from(String(password || '')), b = Buffer.from(pw);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: 'Kata sandi salah' });
  const exp = Date.now() + 180 * 864e5;
  const sig = crypto.createHmac('sha256', pw).update(String(exp)).digest('hex');
  return res.status(200).json({ token: `${exp}.${sig}` });
}
