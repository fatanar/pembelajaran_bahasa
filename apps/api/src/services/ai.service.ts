import prisma from '../prisma';
import config from '../config';

export type SoalType =
  | 'KOTOBA_CHOICE'
  | 'MERANGKAI_KALIMAT'
  | 'MENGISI_PARTIKEL'
  | 'SOAL_CERITA';

export interface GeneratedSoal {
  id: string;
  type: SoalType;
  question: string;
  passage?: string;
  passageTranslation?: string;
  sentenceTemplate?: string;
  tiles?: string[];
  options?: string[];
  correctAnswer: string;
  reading?: string;
  explanation: string;
}

const COMMON_PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'か', 'から', 'まで'];
const FALLBACK_MEANINGS = ['Sekolah', 'Karyawan', 'Buku', 'Makan', 'Rumah', 'Teman', 'Minum', 'Pergi'];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Split a Japanese sentence into natural word/particle chunks for sentence arrangement.
 */
function tokenizeJapaneseSentence(sentence: string): string[] {
  const clean = sentence.replace(/[。．.!?！？]/g, '').trim();
  if (!clean) return [];

  // If sentence already has spaces, split on spaces
  if (clean.includes(' ') || clean.includes('　')) {
    return clean.split(/[\s　]+/).filter(Boolean);
  }

  // Otherwise split around common particles & copula endings
  const parts = clean
    .split(/(は|が|を|に|で|へ|と|も|の|から|まで|です|ます|ました|ません|でした)/g)
    .map((p) => p.trim())
    .filter(Boolean);

  // Merge tiny fragments if too many
  if (parts.length <= 2 && clean.length >= 6) {
    const mid = Math.floor(clean.length / 2);
    return [clean.slice(0, mid), clean.slice(mid)];
  }

  return parts;
}

export class AiSoalService {
  static async generateSoal(params: {
    mode: 'KOTOBA' | 'BUNPO';
    categoryId: number;
    questionTypes?: SoalType[];
    count?: number;
  }): Promise<{
    source: 'GEMINI_AI' | 'SMART_ENGINE';
    categoryName: string;
    mode: 'KOTOBA' | 'BUNPO';
    totalMaterials: number;
    questions: GeneratedSoal[];
  }> {
    const category = await prisma.studyCategory.findUnique({
      where: { id: params.categoryId },
      include: {
        kotobaItems: true,
        bunpoItems: true,
      },
    });

    if (!category) {
      throw new Error('Kategori materi tidak ditemukan.');
    }

    if (params.mode === 'KOTOBA') {
      const totalMaterials = category.kotobaItems.length;
      if (totalMaterials === 0) {
        throw new Error(
          `Kategori Kotoba "${category.name}" masih kosong. Admin perlu menambahkan kosakata terlebih dahulu.`
        );
      }

      const count = Math.min(Math.max(params.count ?? totalMaterials, 1), totalMaterials);

      if (config.geminiApiKey) {
        try {
          const aiQuestions = await this.callGeminiForKotoba(
            category.name,
            category.kotobaItems,
            count
          );
          if (aiQuestions.length > 0) {
            return {
              source: 'GEMINI_AI',
              categoryName: category.name,
              mode: 'KOTOBA',
              totalMaterials,
              questions: aiQuestions,
            };
          }
        } catch (err: any) {
          console.warn('[AI SOAL] Gemini Kotoba fallback activated:', err.message);
        }
      }

      return {
        source: 'SMART_ENGINE',
        categoryName: category.name,
        mode: 'KOTOBA',
        totalMaterials,
        questions: this.buildFallbackKotobaQuestions(category.kotobaItems, count),
      };
    }

    // BUNPO MODE
    const totalMaterials = category.bunpoItems.length;
    if (totalMaterials === 0) {
      throw new Error(
        `Kategori Bunpo "${category.name}" masih kosong. Admin perlu menambahkan materi tata bahasa terlebih dahulu.`
      );
    }

    const requestedTypes: SoalType[] =
      params.questionTypes && params.questionTypes.length > 0
        ? params.questionTypes
        : ['MERANGKAI_KALIMAT', 'MENGISI_PARTIKEL', 'SOAL_CERITA'];

    const maxBunpoCount = totalMaterials * requestedTypes.length;
    const count = Math.min(Math.max(params.count ?? maxBunpoCount, 1), maxBunpoCount);

    if (config.geminiApiKey) {
      try {
        const aiQuestions = await this.callGeminiForBunpo(
          category.name,
          category.bunpoItems,
          requestedTypes,
          count
        );
        if (aiQuestions.length > 0) {
          return {
            source: 'GEMINI_AI',
            categoryName: category.name,
            mode: 'BUNPO',
            totalMaterials,
            questions: aiQuestions,
          };
        }
      } catch (err: any) {
        console.warn('[AI SOAL] Gemini Bunpo fallback activated:', err.message);
      }
    }

    return {
      source: 'SMART_ENGINE',
      categoryName: category.name,
      mode: 'BUNPO',
      totalMaterials,
      questions: this.buildFallbackBunpoQuestions(
        category.name,
        category.bunpoItems,
        requestedTypes,
        count
      ),
    };
  }

  // ==================== GEMINI AI INTEGRATION ====================
  private static async callGeminiAPI(prompt: string): Promise<any[]> {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${config.geminiApiKey}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Gemini API HTTP ${response.status}: ${text}`);
    }

    const data: any = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Empty response from Gemini');
    }

    const parsed = JSON.parse(rawText);
    return Array.isArray(parsed) ? parsed : parsed.questions || [];
  }

  private static async callGeminiForKotoba(
    categoryName: string,
    items: Array<{ japanese: string; reading: string | null; meaning: string; exampleJa: string | null; exampleId: string | null }>,
    count: number
  ): Promise<GeneratedSoal[]> {
    const materialList = items
      .map(
        (k, i) =>
          `${i + 1}. ${k.japanese} (${k.reading || '-'}) = ${k.meaning}${k.exampleJa ? ` | Contoh: ${k.exampleJa} (${k.exampleId || ''})` : ''}`
      )
      .join('\n');

    const prompt = `Kamu adalah guru bahasa Jepang profesional.
Berdasarkan daftar KOTOBA dari materi "${categoryName}" berikut:
${materialList}

Buatlah ${count} soal pilihan ganda bahasa Jepang (type: "KOTOBA_CHOICE") yang bervariasi (tebak arti bahasa Indonesia, tebak bacaan furigana, atau melengkapi kalimat sederhana dengan kosakata di atas).
Kembalikan HANYA JSON array valid dengan format objek berikut:
[
  {
    "id": "k1",
    "type": "KOTOBA_CHOICE",
    "question": "Pertanyaan jelas dalam Bahasa Indonesia (boleh menyertakan kata Jepang)",
    "reading": "WAJIB isi furigana (hiragana/katakana) dari kata kanji yang ada di pertanyaan agar mudah dibaca (kecuali jika soal menanyakan cara baca, isi arti bahasa Indonesianya)",
    "options": ["opsi A", "opsi B", "opsi C", "opsi D"],
    "correctAnswer": "opsi yang benar (harus persis sama dengan salah satu di options)",
    "explanation": "Penjelasan singkat dalam Bahasa Indonesia"
  }
]`;

    const result = await this.callGeminiAPI(prompt);
    return result.slice(0, count).map((q: any, idx: number) => ({
      id: q.id || `ai-k-${idx + 1}`,
      type: 'KOTOBA_CHOICE',
      question: q.question,
      reading: q.reading,
      options: q.options || [],
      correctAnswer: q.correctAnswer,
      explanation: q.explanation || 'Sesuai dengan kosakata pada materi.',
    }));
  }

  private static async callGeminiForBunpo(
    categoryName: string,
    items: Array<{ pattern: string; explanation: string; exampleJa: string; exampleReading: string | null; exampleId: string; particles: string | null }>,
    types: SoalType[],
    count: number
  ): Promise<GeneratedSoal[]> {
    const materialList = items
      .map(
        (b, i) =>
          `${i + 1}. Pola: ${b.pattern} | Penjelasan: ${b.explanation} | Contoh: ${b.exampleJa} (${b.exampleId}) | Partikel: ${b.particles || '-'}`
      )
      .join('\n');

    const prompt = `Kamu adalah guru bahasa Jepang ahli untuk kurikulum Minna no Nihongo.
Berdasarkan daftar BUNPO (Tata Bahasa) dari materi "${categoryName}" berikut:
${materialList}

Buatlah ${count} soal latihan HANYA menggunakan tipe-tipe berikut: ${types.join(', ')}.
Aturan masing-masing tipe:
1. "MERANGKAI_KALIMAT":
   - question: "Susun kata-kata berikut menjadi kalimat bahasa Jepang yang benar untuk arti: '<arti bahasa Indonesia>'"
   - tiles: array potongan kata/partikel acak (misal ["です", "は", "わたし", "学生"])
   - correctAnswer: kalimat lengkap yang benar TANPA spasi (misal "わたしは学生です")
   - reading: cara baca furigana/romaji
   - explanation: penjelasan pola bunpo yang dipakai
2. "MENGISI_PARTIKEL":
   - question: "Pilih partikel yang tepat untuk melengkapi kalimat berikut:"
   - sentenceTemplate: kalimat Jepang dengan bagian partikel diganti "[ ___ ]" (misal "わたし [ ___ ] 学生です。")
   - options: 4 pilihan partikel (misal ["は", "を", "に", "で"])
   - correctAnswer: partikel yang benar (harus sama persis dengan salah satu options)
   - reading: cara baca furigana (hiragana/katakana) dari kalimat tersebut agar huruf kanji dapat dibaca
   - explanation: penjelasan fungsi partikel tersebut
3. "SOAL_CERITA":
   - passage: cerita pendek atau dialog bahasa Jepang (2-4 kalimat) menggunakan pola bunpo dari materi di atas
   - passageTranslation: terjemahan cerita dalam Bahasa Indonesia
   - question: pertanyaan pemahaman berdasarkan cerita di atas (dalam Bahasa Indonesia)
   - reading: cara baca furigana (hiragana/katakana) untuk kata-kata kanji penting pada bacaan/pertanyaan
   - options: 4 pilihan jawaban
   - correctAnswer: jawaban yang benar (harus sama persis dengan salah satu options)
   - explanation: penjelasan jawaban berdasarkan isi cerita

Kembalikan HANYA JSON array valid sesuai format di atas.`;

    const result = await this.callGeminiAPI(prompt);
    return result.slice(0, count).map((q: any, idx: number) => ({
      id: q.id || `ai-b-${idx + 1}`,
      type: q.type,
      question: q.question,
      passage: q.passage,
      passageTranslation: q.passageTranslation,
      sentenceTemplate: q.sentenceTemplate,
      tiles: q.tiles,
      options: q.options,
      correctAnswer: q.correctAnswer,
      reading: q.reading,
      explanation: q.explanation || 'Sesuai dengan pola tata bahasa pada materi.',
    }));
  }

  // ==================== SMART FALLBACK ENGINE ====================
  private static buildFallbackKotobaQuestions(
    items: Array<{ id: number; japanese: string; reading: string | null; meaning: string }>,
    count: number
  ): GeneratedSoal[] {
    const questions: GeneratedSoal[] = [];
    const pool = shuffleArray(items);

    for (let i = 0; i < count; i++) {
      const item = pool[i % pool.length];
      const askReading = Boolean(item.reading) && i % 3 === 2;

      if (askReading && item.reading) {
        const otherReadings = shuffleArray(
          items.filter((x) => x.id !== item.id && x.reading).map((x) => x.reading as string)
        );
        const distractors = [...otherReadings, 'あした', 'せんせい', 'にほん', 'がっこう']
          .filter((r) => r !== item.reading)
          .slice(0, 3);
        const options = shuffleArray([item.reading, ...distractors]);

        questions.push({
          id: `fb-k-${i + 1}`,
          type: 'KOTOBA_CHOICE',
          question: `Bagaimana cara baca (furigana) dari kata "${item.japanese}"?`,
          reading: item.meaning,
          options,
          correctAnswer: item.reading,
          explanation: `"${item.japanese}" dibaca "${item.reading}" dan artinya "${item.meaning}".`,
        });
      } else {
        const otherMeanings = shuffleArray(
          items.filter((x) => x.id !== item.id).map((x) => x.meaning)
        );
        const distractors = [...otherMeanings, ...FALLBACK_MEANINGS]
          .filter((m) => m.toLowerCase() !== item.meaning.toLowerCase())
          .slice(0, 3);
        const options = shuffleArray([item.meaning, ...distractors]);

        questions.push({
          id: `fb-k-${i + 1}`,
          type: 'KOTOBA_CHOICE',
          question: `Apa arti bahasa Indonesia dari kosakata "${item.japanese}"?`,
          reading: item.reading || undefined,
          options,
          correctAnswer: item.meaning,
          explanation: `"${item.japanese}"${item.reading ? ` (${item.reading})` : ''} berarti "${item.meaning}".`,
        });
      }
    }

    return questions;
  }

  private static buildFallbackBunpoQuestions(
    categoryName: string,
    items: Array<{
      id: number;
      pattern: string;
      explanation: string;
      exampleJa: string;
      exampleReading: string | null;
      exampleId: string;
      particles: string | null;
    }>,
    types: SoalType[],
    count: number
  ): GeneratedSoal[] {
    const questions: GeneratedSoal[] = [];
    const pool = shuffleArray(items);

    for (let i = 0; i < count; i++) {
      const targetType = types[i % types.length];
      const item = pool[i % pool.length];

      if (targetType === 'MERANGKAI_KALIMAT') {
        const chunks = tokenizeJapaneseSentence(item.exampleJa);
        const cleanSentence = chunks.join('');
        questions.push({
          id: `fb-b-arrange-${i + 1}`,
          type: 'MERANGKAI_KALIMAT',
          question: `Susun kata-kata berikut menjadi kalimat bahasa Jepang yang benar untuk arti: "${item.exampleId}"`,
          tiles: shuffleArray(chunks),
          correctAnswer: cleanSentence,
          reading: item.exampleReading || item.pattern,
          explanation: `Pola: ${item.pattern}. ${item.explanation}`,
        });
      } else if (targetType === 'MENGISI_PARTIKEL') {
        const explicitParticles = item.particles
          ? item.particles.split(/[,、\s]+/).map((p) => p.trim()).filter(Boolean)
          : [];
        const foundParticle =
          explicitParticles.find((p) => item.exampleJa.includes(p)) ||
          COMMON_PARTICLES.find((p) => item.exampleJa.includes(p)) ||
          'は';

        const template = item.exampleJa.includes(foundParticle)
          ? item.exampleJa.replace(foundParticle, ' [ ___ ] ')
          : `${item.exampleJa} [ ___ ]`;

        const distractors = shuffleArray(
          COMMON_PARTICLES.filter((p) => p !== foundParticle)
        ).slice(0, 3);
        const options = shuffleArray([foundParticle, ...distractors]);

        questions.push({
          id: `fb-b-particle-${i + 1}`,
          type: 'MENGISI_PARTIKEL',
          question: 'Pilih partikel yang paling tepat untuk melengkapi kalimat berikut:',
          sentenceTemplate: template,
          options,
          correctAnswer: foundParticle,
          reading: item.exampleReading || undefined,
          explanation: `Partikel yang tepat adalah "${foundParticle}". Pola ${item.pattern}: ${item.explanation}`,
        });
      } else {
        // SOAL_CERITA
        const storyItems = pool.slice(0, Math.min(3, pool.length));
        const passage = storyItems.map((s) => s.exampleJa).join(' ');
        const passageTranslation = storyItems.map((s) => s.exampleId).join(' ');
        const focusItem = storyItems[i % storyItems.length];

        const otherMeanings = shuffleArray(
          items.filter((x) => x.id !== focusItem.id).map((x) => x.exampleId)
        );
        const distractors = [
          ...otherMeanings,
          'Mereka pergi berbelanja ke supermarket besok pagi.',
          'Dia tidak suka minum kopi di kantor.',
          'Hari ini cuacanya sangat dingin dan turun salju.',
        ]
          .filter((m) => m !== focusItem.exampleId)
          .slice(0, 3);

        const options = shuffleArray([focusItem.exampleId, ...distractors]);

        questions.push({
          id: `fb-b-story-${i + 1}`,
          type: 'SOAL_CERITA',
          question: `Berdasarkan bacaan dari materi "${categoryName}" di atas, manakah pernyataan yang sesuai dengan kalimat "${focusItem.exampleJa}"?`,
          passage,
          passageTranslation,
          reading: focusItem.exampleReading || undefined,
          options,
          correctAnswer: focusItem.exampleId,
          explanation: `Kalimat "${focusItem.exampleJa}" menggunakan pola ${focusItem.pattern} yang artinya "${focusItem.exampleId}".`,
        });
      }
    }

    return questions;
  }
}
