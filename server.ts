import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_SENTRA = [
  'Sentra Balok & Konstruksi',
  'Sentra Bahan Alam & Sains',
  'Sentra Seni & Kreasi',
  'Sentra Main Peran',
  'Sentra Persiapan',
  'Sentra Imtaq & Budi Pekerti',
  'Sentra Gerak & Musik',
];

const ALLOWED_TEMA = [
  'Aku Sayang Bumi',
  'Aku Cinta Indonesia',
  'Bermain dan Bekerjasama',
  'Imajinasiku & Kreativitas',
  'Diriku & Keluargaku',
  'Lingkungan Sekitarku',
];

const ALLOWED_ELEMEN = [
  'Nilai Agama & Budi Pekerti',
  'Jati Diri',
  'Dasar Literasi & STEAM',
];

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/generate-activity', async (req, res) => {
    try {
      const body = req.body ?? {};
      const usia = body.usia === '5-6' ? '5-6' : '4-5';
      const sentraInput =
        typeof body.sentra === 'string' && ALLOWED_SENTRA.includes(body.sentra)
          ? body.sentra
          : 'Pilih otomatis yang paling cocok dari daftar sentra';
      const temaInput =
        typeof body.tema === 'string' && ALLOWED_TEMA.includes(body.tema)
          ? body.tema
          : 'Pilih otomatis yang paling cocok dari daftar tema';
      const topikKhusus =
        typeof body.topikKhusus === 'string' ? body.topikKhusus.trim().slice(0, 200) : '';
      const jumlahRaw = Number(body.jumlah);
      const jumlah = Number.isFinite(jumlahRaw) ? Math.min(3, Math.max(1, Math.round(jumlahRaw))) : 1;

      const ai = getGeminiClient();

      const prompt = [
        `Buatkan ${jumlah} ide kegiatan bermain TK berbasis Loose Parts dan Kurikulum Merdeka PAUD.`,
        `Target kelompok usia: ${usia === '4-5' ? 'Kelompok A (usia 4–5 tahun)' : 'Kelompok B (usia 5–6 tahun)'}.`,
        `Sentra yang diinginkan: ${sentraInput}.`,
        `Tema yang diinginkan: ${temaInput}.`,
        topikKhusus ? `Fokus topik/inspirasi khusus dari guru: "${topikKhusus}".` : '',
        `Aturan ketat:`,
        `- Field "sentra" WAJIB persis salah satu dari: ${ALLOWED_SENTRA.join(' | ')}.`,
        `- Field "tema" WAJIB persis salah satu dari: ${ALLOWED_TEMA.join(' | ')}.`,
        `- Field "usia" WAJIB bernilai "${usia}".`,
        `- Field "looseParts" berisi 4 sampai 6 alat dan bahan lepasan (loose parts) yang mudah ditemukan di Indonesia dan aman untuk usia TK.`,
        `- Field "tujuanCapaian" berisi tepat 2 item dengan "elemen" persis salah satu dari: ${ALLOWED_ELEMEN.join(' | ')}.`,
        `- Field "langkahRingkas" berisi tepat 3 tahap berurutan dengan "tahap" persis: "Pembukaan", lalu "Inti", lalu "Refleksi".`,
        `- Field "pertanyaanPemantik" berisi 2 pertanyaan terbuka untuk menstimulasi nalar kritis anak.`,
      ]
        .filter(Boolean)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Anda adalah pakar kurikulum PAUD & TK Kurikulum Merdeka Indonesia yang merancang kegiatan bermain sentra berbasis loose parts yang konkret, kreatif, aman, dan praktis bagi guru TK.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                namaKegiatan: { type: Type.STRING },
                sentra: { type: Type.STRING },
                tema: { type: Type.STRING },
                subTema: { type: Type.STRING },
                usia: { type: Type.STRING },
                durasiMenit: { type: Type.INTEGER },
                looseParts: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                tujuanCapaian: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      elemen: { type: Type.STRING },
                      deskripsi: { type: Type.STRING },
                    },
                    required: ['elemen', 'deskripsi'],
                  },
                },
                langkahRingkas: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      tahap: { type: Type.STRING },
                      instruksi: { type: Type.STRING },
                    },
                    required: ['tahap', 'instruksi'],
                  },
                },
                pertanyaanPemantik: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                'namaKegiatan',
                'sentra',
                'tema',
                'subTema',
                'usia',
                'durasiMenit',
                'looseParts',
                'tujuanCapaian',
                'langkahRingkas',
                'pertanyaanPemantik',
              ],
            },
          },
        },
      });

      const rawText = (response.text ?? '[]').trim();
      const parsed = JSON.parse(rawText);
      const list = Array.isArray(parsed) ? parsed : [];

      const now = Date.now();
      const normalized = list.map((item, idx) => {
        const sentra = ALLOWED_SENTRA.includes(item.sentra)
          ? item.sentra
          : ALLOWED_SENTRA[0];
        const tema = ALLOWED_TEMA.includes(item.tema)
          ? item.tema
          : ALLOWED_TEMA[0];
        const tahapan: Array<'Pembukaan' | 'Inti' | 'Refleksi'> = [
          'Pembukaan',
          'Inti',
          'Refleksi',
        ];

        return {
          id: `gen-${now}-${idx}`,
          namaKegiatan: String(item.namaKegiatan || 'Kegiatan Bermain Sentra TK'),
          sentra,
          tema,
          subTema: String(item.subTema || 'Eksplorasi Tema TK'),
          usia,
          durasiMenit: Math.min(90, Math.max(25, Number(item.durasiMenit) || 45)),
          looseParts: Array.isArray(item.looseParts)
            ? item.looseParts.map((lp: unknown) => String(lp)).filter(Boolean)
            : [],
          tujuanCapaian: Array.isArray(item.tujuanCapaian)
            ? item.tujuanCapaian.slice(0, 3).map((tc: { elemen?: string; deskripsi?: string }) => ({
                elemen: ALLOWED_ELEMEN.includes(String(tc?.elemen))
                  ? tc.elemen
                  : 'Dasar Literasi & STEAM',
                deskripsi: String(tc?.deskripsi || ''),
              }))
            : [],
          langkahRingkas: tahapan.map((tahap, stepIdx) => {
            const match = Array.isArray(item.langkahRingkas)
              ? item.langkahRingkas.find((l: { tahap?: string }) => l?.tahap === tahap) ??
                item.langkahRingkas[stepIdx]
              : null;
            return {
              tahap,
              instruksi: String(match?.instruksi || ''),
            };
          }),
          pertanyaanPemantik: Array.isArray(item.pertanyaanPemantik)
            ? item.pertanyaanPemantik.map((q: unknown) => String(q)).filter(Boolean)
            : [],
          isCustom: true,
        };
      });

      res.json({ activities: normalized });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (message === 'GEMINI_API_KEY_MISSING') {
        res.status(500).json({
          error:
            'Kunci layanan belum tersedia. Periksa pengaturan Secrets untuk GEMINI_API_KEY.',
        });
        return;
      }
      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'Batas permintaan sementara tercapai. Silakan coba lagi beberapa saat lagi.',
        });
        return;
      }
      if (message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error:
            'Akses layanan tidak valid. Silakan periksa GEMINI_API_KEY di panel Settings > Secrets.',
        });
        return;
      }
      console.error('Error generating PAUD activity:', err);
      res.status(500).json({
        error: 'Gagal menghasilkan ide kegiatan. Silakan coba kembali.',
      });
    }
  });

  const distPath = path.resolve(__dirname, 'dist');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start';

  if (isProduction && fs.existsSync(path.join(distPath, 'index.html'))) {
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      app.use(express.static(distPath));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
