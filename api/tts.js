import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const VOICE_PROFILES = {
  el: {
    voice: 'el-GR-NestorasNeural',
    rate: '-18%',
    pitch: '-14Hz',
  },
  en: {
    voice: 'en-GB-RyanNeural',
    rate: '-8%',
    pitch: '-4Hz',
  },
};

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 120;
const ipHits = new Map();

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (origin === 'https://socioskool.vercel.app') return true;
  if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return true;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return true;
  if (origin === 'capacitor://localhost' || origin === 'https://localhost') return true;
  return false;
}

function checkRateLimit(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : String(forwarded || ''))
    .split(',')[0]
    .trim() || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.windowStart >= RATE_WINDOW_MS) {
    ipHits.set(ip, { count: 1, windowStart: now });
    if (ipHits.size > 500) {
      for (const [key, val] of ipHits.entries()) {
        if (now - val.windowStart >= RATE_WINDOW_MS) ipHits.delete(key);
      }
    }
    return true;
  }
  entry.count += 1;
  return entry.count <= RATE_MAX_REQUESTS;
}

function sanitizeText(raw, lang = 'el') {
  const ampWord = lang === 'en' ? ' and ' : ' και ';
  return String(raw || '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/&/g, ampWord)
    .replace(/[<>*_`#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1200);
}

export default async function handler(req, res) {
  const origin = req.headers?.origin;
  if (origin && !isAllowedOrigin(origin)) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://socioskool.vercel.app');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!checkRateLimit(req)) {
    return res.status(429).json({ error: 'Rate limit exceeded' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const lang = body.lang === 'en' ? 'en' : 'el';
    const profile = VOICE_PROFILES[lang];
    const text = sanitizeText(body.text, lang);
    if (!text) {
      return res.status(400).json({ error: 'Missing text' });
    }

    const tts = new MsEdgeTTS();
    await tts.setMetadata(profile.voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

    const audioBuffer = await new Promise((resolve, reject) => {
      const { audioStream } = tts.toStream(text, {
        rate: profile.rate,
        pitch: profile.pitch,
      });
      const chunks = [];
      audioStream.on('data', (chunk) => chunks.push(chunk));
      audioStream.on('end', () => resolve(Buffer.concat(chunks)));
      audioStream.on('error', (err) => reject(err));
    });

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.status(200).send(audioBuffer);
  } catch (err) {
    console.error('[SocioLab TTS] Error:', err);
    return res.status(502).json({ error: 'TTS generation failed' });
  }
}
