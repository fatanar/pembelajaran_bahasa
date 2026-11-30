import { PrismaClient, LessonType, ExerciseType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ─────────────────────────────────────────────────────────────────────────────
// DATA DEFINITIONS
// ─────────────────────────────────────────────────────────────────────────────

interface ChapterSeed {
  number: number;
  title: string;
  titleJa: string;
  description: string;
  orderIndex: number;
  vocabulary: VocabSeed[];
  grammar: GrammarSeed[];
  lessons: LessonSeed[];
}

interface VocabSeed {
  word: string;
  reading: string;
  meaning: string;
  example?: string;
  exampleMeaning?: string;
}

interface GrammarSeed {
  pattern: string;
  explanation: string;
  examples: string;
  orderIndex: number;
}

interface LessonSeed {
  title: string;
  type: LessonType;
  orderIndex: number;
  content: string;
  xpReward: number;
  exercises: ExerciseSeed[];
}

interface ExerciseSeed {
  type: ExerciseType;
  question: string;
  questionJa?: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
  orderIndex: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTERS 1–25 (Minna no Nihongo I & II)
// ─────────────────────────────────────────────────────────────────────────────

const chapters: ChapterSeed[] = [
  // ───── Chapter 1 ─────
  {
    number: 1,
    title: 'Saya adalah Mike Miller',
    titleJa: 'わたしはマイク・ミラーです',
    description: 'Memperkenalkan diri dengan menggunakan pola kalimat "～は～です". Belajar menyebutkan nama, kewarganegaraan, dan pekerjaan.',
    orderIndex: 1,
    vocabulary: [
      { word: 'わたし', reading: 'わたし', meaning: 'saya / aku', example: 'わたしはがくせいです。', exampleMeaning: 'Saya adalah pelajar.' },
      { word: 'あなた', reading: 'あなた', meaning: 'kamu / Anda', example: 'あなたはだれですか。', exampleMeaning: 'Anda siapa?' },
      { word: 'かれ', reading: 'かれ', meaning: 'dia (laki-laki)', example: 'かれはせんせいです。', exampleMeaning: 'Dia (laki-laki) adalah guru.' },
      { word: 'かのじょ', reading: 'かのじょ', meaning: 'dia (perempuan)', example: 'かのじょはいしゃです。', exampleMeaning: 'Dia (perempuan) adalah dokter.' },
      { word: 'せんせい', reading: 'せんせい', meaning: 'guru / sensei', example: 'やまださんはせんせいです。', exampleMeaning: 'Pak Yamada adalah guru.' },
      { word: 'がくせい', reading: 'がくせい', meaning: 'pelajar / mahasiswa', example: 'わたしはがくせいです。', exampleMeaning: 'Saya adalah pelajar.' },
      { word: 'かいしゃいん', reading: 'かいしゃいん', meaning: 'karyawan perusahaan', example: 'ちちはかいしゃいんです。', exampleMeaning: 'Ayah saya adalah karyawan.' },
      { word: 'いしゃ', reading: 'いしゃ', meaning: 'dokter', example: 'かのじょはいしゃです。', exampleMeaning: 'Dia adalah dokter.' },
      { word: 'にほんじん', reading: 'にほんじん', meaning: 'orang Jepang', example: 'やまだくんはにほんじんです。', exampleMeaning: 'Yamada adalah orang Jepang.' },
      { word: 'なまえ', reading: 'なまえ', meaning: 'nama', example: 'おなまえはなんですか。', exampleMeaning: 'Siapa nama Anda?' },
      { word: 'はじめまして', reading: 'はじめまして', meaning: 'senang bertemu (salam perkenalan)', example: 'はじめまして、ミラーです。', exampleMeaning: 'Senang bertemu, saya Miller.' },
      { word: 'どうぞよろしく', reading: 'どうぞよろしく', meaning: 'senang bertemu / mohon bantuannya', example: 'どうぞよろしくおねがいします。', exampleMeaning: 'Mohon bantuannya.' },
    ],
    grammar: [
      {
        pattern: 'NはNです',
        explanation: 'Pola kalimat dasar untuk menyatakan identitas atau keadaan. "は" adalah partikel topik dan "です" adalah kata kerja kopula (seperti "adalah" dalam bahasa Indonesia).',
        examples: JSON.stringify([
          { jp: 'わたしはミラーです。', id: 'Saya adalah Miller.' },
          { jp: 'これはほんです。', id: 'Ini adalah buku.' },
          { jp: 'やまださんはせんせいです。', id: 'Pak Yamada adalah guru.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'NはNではありません',
        explanation: 'Bentuk negatif dari "NはNです". Digunakan untuk menyangkal identitas atau keadaan. "ではありません" = bukan.',
        examples: JSON.stringify([
          { jp: 'わたしはせんせいではありません。', id: 'Saya bukan guru.' },
          { jp: 'これはほんではありません。', id: 'Ini bukan buku.' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'NはNですか',
        explanation: 'Kalimat tanya. Tambahkan "か" di akhir kalimat untuk membuat pertanyaan ya/tidak. Tidak perlu mengubah intonasi naik.',
        examples: JSON.stringify([
          { jp: 'あなたはがくせいですか。', id: 'Apakah Anda pelajar?' },
          { jp: 'やまださんはいしゃですか。', id: 'Apakah Pak Yamada dokter?' },
        ]),
        orderIndex: 3,
      },
      {
        pattern: 'Nも',
        explanation: '"も" menggantikan "は" dan berarti "juga". Digunakan untuk menambahkan informasi yang serupa.',
        examples: JSON.stringify([
          { jp: 'わたしもがくせいです。', id: 'Saya juga pelajar.' },
          { jp: 'かれもにほんじんです。', id: 'Dia juga orang Jepang.' },
        ]),
        orderIndex: 4,
      },
    ],
    lessons: [
      {
        title: 'Memperkenalkan Diri (Kosakata)',
        type: LessonType.VOCABULARY,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Di bab ini Anda akan belajar cara memperkenalkan diri dalam bahasa Jepang.',
          sections: [
            { title: 'Kata Ganti Orang', content: 'わたし (saya), あなた (kamu), かれ (dia♂), かのじょ (dia♀)' },
            { title: 'Profesi', content: 'せんせい (guru), がくせい (pelajar), いしゃ (dokter), かいしゃいん (karyawan)' },
          ],
        }),
        xpReward: 15,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Apa arti dari kata "わたし"?',
            options: ['kamu', 'saya', 'dia', 'mereka'],
            correctAnswer: 'saya',
            explanation: '"わたし" (watashi) berarti "saya" atau "aku" dalam bahasa Jepang.',
            orderIndex: 1,
          },
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana cara mengucapkan "pelajar" dalam bahasa Jepang?',
            options: ['せんせい', 'かいしゃいん', 'がくせい', 'いしゃ'],
            correctAnswer: 'がくせい',
            explanation: '"がくせい" (gakusei) berarti pelajar atau mahasiswa.',
            orderIndex: 2,
          },
          {
            type: ExerciseType.TRANSLATION,
            question: 'Terjemahkan ke bahasa Indonesia: "かれはいしゃです。"',
            questionJa: 'かれはいしゃです。',
            options: ['Dia (laki-laki) adalah dokter.', 'Dia (laki-laki) adalah guru.', 'Dia (perempuan) adalah dokter.', 'Dia adalah pelajar.'],
            correctAnswer: 'Dia (laki-laki) adalah dokter.',
            explanation: '"かれ" = dia (laki-laki), "いしゃ" = dokter, "です" = adalah.',
            orderIndex: 3,
          },
          {
            type: ExerciseType.FILL_BLANK,
            question: 'Lengkapi kalimat: "わたし___ ミラーです。" (Saya adalah Miller.)',
            options: ['が', 'は', 'を', 'に'],
            correctAnswer: 'は',
            explanation: '"は" (wa) adalah partikel topik yang digunakan setelah subjek kalimat.',
            orderIndex: 4,
          },
        ],
      },
      {
        title: 'Pola Kalimat Dasar NはNです',
        type: LessonType.GRAMMAR,
        orderIndex: 2,
        content: JSON.stringify({
          introduction: 'Pola "NはNです" adalah pola kalimat paling dasar dalam bahasa Jepang.',
          sections: [
            { title: 'Struktur', content: 'Topik + は + Predikat + です' },
            { title: 'Contoh Positif', content: 'わたしはがくせいです。 (Saya adalah pelajar.)' },
            { title: 'Contoh Negatif', content: 'わたしはせんせいではありません。 (Saya bukan guru.)' },
            { title: 'Contoh Tanya', content: 'あなたはがくせいですか。 (Apakah Anda pelajar?)' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Pilih kalimat yang benar untuk "Saya adalah guru":',
            options: ['わたしはせんせいですか。', 'わたしはせんせいです。', 'わたしはせんせいではありません。', 'あなたはせんせいです。'],
            correctAnswer: 'わたしはせんせいです。',
            explanation: 'Pola NはNです: わたし (saya) + は + せんせい (guru) + です (adalah).',
            orderIndex: 1,
          },
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana bentuk negatif "Saya bukan pelajar"?',
            options: ['わたしはがくせいです。', 'わたしはがくせいですか。', 'わたしはがくせいではありません。', 'わたしもがくせいです。'],
            correctAnswer: 'わたしはがくせいではありません。',
            explanation: '"ではありません" digunakan untuk menyangkal, berarti "bukan".',
            orderIndex: 2,
          },
          {
            type: ExerciseType.TRUE_FALSE,
            question: '"も" dalam kalimat "わたしもがくせいです" berarti "juga".',
            questionJa: 'わたしもがくせいです',
            options: ['Benar', 'Salah'],
            correctAnswer: 'Benar',
            explanation: '"も" (mo) memang berarti "juga" dan menggantikan partikel "は".',
            orderIndex: 3,
          },
        ],
      },
    ],
  },

  // ───── Chapter 2 ─────
  {
    number: 2,
    title: 'Ini apa?',
    titleJa: 'これはなんですか',
    description: 'Belajar kata tunjuk これ/それ/あれ dan menanyakan nama benda dalam bahasa Jepang.',
    orderIndex: 2,
    vocabulary: [
      { word: 'これ', reading: 'これ', meaning: 'ini (dekat pembicara)', example: 'これはほんです。', exampleMeaning: 'Ini adalah buku.' },
      { word: 'それ', reading: 'それ', meaning: 'itu (dekat lawan bicara)', example: 'それはペンですか。', exampleMeaning: 'Apakah itu pena?' },
      { word: 'あれ', reading: 'あれ', meaning: 'itu (jauh dari keduanya)', example: 'あれはつくえです。', exampleMeaning: 'Itu adalah meja.' },
      { word: 'なん/なに', reading: 'なん/なに', meaning: 'apa', example: 'これはなんですか。', exampleMeaning: 'Ini apa?' },
      { word: 'ほん', reading: 'ほん', meaning: 'buku', example: 'これはにほんごのほんです。', exampleMeaning: 'Ini adalah buku bahasa Jepang.' },
      { word: 'ざっし', reading: 'ざっし', meaning: 'majalah', example: 'それはざっしです。', exampleMeaning: 'Itu adalah majalah.' },
      { word: 'しんぶん', reading: 'しんぶん', meaning: 'koran', example: 'あれはしんぶんです。', exampleMeaning: 'Itu adalah koran.' },
      { word: 'ノート', reading: 'のーと', meaning: 'buku catatan / notebook', example: 'このノートはわたしのです。', exampleMeaning: 'Buku catatan ini milik saya.' },
      { word: 'えんぴつ', reading: 'えんぴつ', meaning: 'pensil', example: 'えんぴつをかしてください。', exampleMeaning: 'Tolong pinjamkan pensil.' },
      { word: 'かさ', reading: 'かさ', meaning: 'payung', example: 'このかさはだれのですか。', exampleMeaning: 'Payung ini milik siapa?' },
      { word: 'かばん', reading: 'かばん', meaning: 'tas', example: 'あのかばんはいくらですか。', exampleMeaning: 'Tas itu berapa harganya?' },
      { word: 'くるま', reading: 'くるま', meaning: 'mobil', example: 'あれはわたしのくるまです。', exampleMeaning: 'Itu adalah mobil saya.' },
      { word: 'だれ', reading: 'だれ', meaning: 'siapa', example: 'これはだれのほんですか。', exampleMeaning: 'Ini buku siapa?' },
      { word: 'の', reading: 'の', meaning: 'partikel kepemilikan (milik)', example: 'これはわたしのほんです。', exampleMeaning: 'Ini adalah buku saya.' },
    ],
    grammar: [
      {
        pattern: 'これ/それ/あれはNですか',
        explanation: 'Kata tunjuk: これ (ini - dekat pembicara), それ (itu - dekat lawan bicara), あれ (itu - jauh dari keduanya). Digunakan untuk menunjuk benda.',
        examples: JSON.stringify([
          { jp: 'これはほんです。', id: 'Ini adalah buku.' },
          { jp: 'それはなんですか。', id: 'Itu apa?' },
          { jp: 'あれはわたしのくるまです。', id: 'Itu adalah mobil saya.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'NのN (kepemilikan)',
        explanation: '"の" digunakan untuk menunjukkan kepemilikan atau hubungan antara dua kata benda. Mirip dengan kata ganti kepemilikan atau "of" dalam bahasa Inggris.',
        examples: JSON.stringify([
          { jp: 'わたしのほん', id: 'buku saya' },
          { jp: 'にほんごのほん', id: 'buku bahasa Jepang' },
          { jp: 'これはだれのかさですか。', id: 'Payung ini milik siapa?' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'そうです / ちがいます',
        explanation: '"そうです" berarti "ya, betul" dan "ちがいます" berarti "tidak, salah". Digunakan sebagai jawaban konfirmasi.',
        examples: JSON.stringify([
          { jp: 'A: これはほんですか。 B: はい、そうです。', id: 'A: Apakah ini buku? B: Ya, betul.' },
          { jp: 'A: それはざっしですか。 B: いいえ、ちがいます。', id: 'A: Apakah itu majalah? B: Tidak, salah.' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Kata Tunjuk Benda (これ・それ・あれ)',
        type: LessonType.VOCABULARY,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Kata tunjuk digunakan untuk menunjuk benda berdasarkan jaraknya dari pembicara.',
          sections: [
            { title: 'これ (kore)', content: 'Menunjuk benda yang dekat dengan PEMBICARA.' },
            { title: 'それ (sore)', content: 'Menunjuk benda yang dekat dengan LAWAN BICARA.' },
            { title: 'あれ (are)', content: 'Menunjuk benda yang JAUH dari kedua pihak.' },
          ],
        }),
        xpReward: 15,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Kata tunjuk mana yang digunakan untuk benda yang dekat dengan pembicara?',
            options: ['あれ', 'それ', 'これ', 'どれ'],
            correctAnswer: 'これ',
            explanation: '"これ" (kore) digunakan untuk benda yang dekat dengan pembicara.',
            orderIndex: 1,
          },
          {
            type: ExerciseType.TRANSLATION,
            question: 'Terjemahkan: "それはなんですか。"',
            questionJa: 'それはなんですか。',
            options: ['Ini apa?', 'Itu apa?', 'Siapa itu?', 'Ini milik siapa?'],
            correctAnswer: 'Itu apa?',
            explanation: '"それ" = itu (dekat lawan bicara), "なん" = apa.',
            orderIndex: 2,
          },
          {
            type: ExerciseType.FILL_BLANK,
            question: '"Buku saya" dalam bahasa Jepang adalah "わたし___ほん".',
            options: ['は', 'の', 'を', 'が'],
            correctAnswer: 'の',
            explanation: '"の" digunakan untuk menunjukkan kepemilikan: わたしのほん = buku saya.',
            orderIndex: 3,
          },
        ],
      },
    ],
  },

  // ───── Chapter 3 ─────
  {
    number: 3,
    title: 'Di sini ada apa?',
    titleJa: 'ここになにがありますか',
    description: 'Belajar menyatakan keberadaan benda dan orang menggunakan あります dan います.',
    orderIndex: 3,
    vocabulary: [
      { word: 'ここ', reading: 'ここ', meaning: 'di sini (dekat pembicara)', example: 'ここにほんがあります。', exampleMeaning: 'Di sini ada buku.' },
      { word: 'そこ', reading: 'そこ', meaning: 'di situ (dekat lawan bicara)', example: 'そこにかばんがあります。', exampleMeaning: 'Di situ ada tas.' },
      { word: 'あそこ', reading: 'あそこ', meaning: 'di sana (jauh dari keduanya)', example: 'あそこにトイレがあります。', exampleMeaning: 'Di sana ada toilet.' },
      { word: 'あります', reading: 'あります', meaning: 'ada (untuk benda mati)', example: 'つくえのうえにほんがあります。', exampleMeaning: 'Di atas meja ada buku.' },
      { word: 'います', reading: 'います', meaning: 'ada (untuk makhluk hidup)', example: 'へやにねこがいます。', exampleMeaning: 'Di kamar ada kucing.' },
      { word: 'つくえ', reading: 'つくえ', meaning: 'meja (belajar)', example: 'つくえのしたにねこがいます。', exampleMeaning: 'Di bawah meja ada kucing.' },
      { word: 'いす', reading: 'いす', meaning: 'kursi', example: 'いすのうえにかばんがあります。', exampleMeaning: 'Di atas kursi ada tas.' },
      { word: 'うえ', reading: 'うえ', meaning: 'atas / di atas', example: 'ほんのうえにめがねがあります。', exampleMeaning: 'Di atas buku ada kacamata.' },
      { word: 'した', reading: 'した', meaning: 'bawah / di bawah', example: 'つくえのしたにねこがいます。', exampleMeaning: 'Di bawah meja ada kucing.' },
      { word: 'まえ', reading: 'まえ', meaning: 'depan / di depan', example: 'えきのまえにコンビニがあります。', exampleMeaning: 'Di depan stasiun ada konbini.' },
      { word: 'うしろ', reading: 'うしろ', meaning: 'belakang / di belakang', example: 'いえのうしろにこうえんがあります。', exampleMeaning: 'Di belakang rumah ada taman.' },
      { word: 'となり', reading: 'となり', meaning: 'sebelah / di samping', example: 'わたしのとなりにやまださんがいます。', exampleMeaning: 'Di sebelah saya ada Pak Yamada.' },
    ],
    grammar: [
      {
        pattern: 'NにNがあります',
        explanation: '"あります" digunakan untuk menyatakan keberadaan benda mati (tidak bergerak/tidak hidup). Pola: Tempat + に + Benda + が + あります',
        examples: JSON.stringify([
          { jp: 'つくえのうえにほんがあります。', id: 'Di atas meja ada buku.' },
          { jp: 'へやにテレビがあります。', id: 'Di kamar ada TV.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'NにNがいます',
        explanation: '"います" digunakan untuk menyatakan keberadaan makhluk hidup (orang, hewan). Pola: Tempat + に + Orang/Hewan + が + います',
        examples: JSON.stringify([
          { jp: 'へやにおとうさんがいます。', id: 'Di kamar ada ayah.' },
          { jp: 'にわにいぬがいます。', id: 'Di halaman ada anjing.' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'NはNにあります/います',
        explanation: 'Versi terbalik: menyatakan posisi dari suatu benda/orang. Topik + は + Tempat + に + あります/います',
        examples: JSON.stringify([
          { jp: 'ほんはつくえのうえにあります。', id: 'Buku ada di atas meja.' },
          { jp: 'ねこはいすのしたにいます。', id: 'Kucing ada di bawah kursi.' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'あります vs います',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Dua kata kerja keberadaan: あります untuk benda mati, います untuk makhluk hidup.',
          sections: [
            { title: 'あります', content: 'Untuk benda: つくえ、ほん、かばん, dll.' },
            { title: 'います', content: 'Untuk orang dan hewan: ひと、ねこ、いぬ, dll.' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Kata kerja mana yang digunakan untuk "Di sana ada kucing"?',
            options: ['あります', 'います', 'です', 'あります atau います'],
            correctAnswer: 'います',
            explanation: 'Kucing (ねこ) adalah makhluk hidup, maka gunakan "います".',
            orderIndex: 1,
          },
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Pilih kalimat yang benar untuk "Di atas meja ada buku":',
            options: ['つくえのうえにほんがいます。', 'つくえのうえにほんがあります。', 'ほんはつくえのうえがあります。', 'ほんにつくえのうえがあります。'],
            correctAnswer: 'つくえのうえにほんがあります。',
            explanation: 'Pola: Tempat(つくえのうえ) + に + Benda(ほん) + が + あります。',
            orderIndex: 2,
          },
          {
            type: ExerciseType.FILL_BLANK,
            question: '"へやにおかあさんが___。" (Di kamar ada ibu.)',
            options: ['あります', 'います', 'です', 'ありません'],
            correctAnswer: 'います',
            explanation: 'Ibu (おかあさん) adalah manusia/makhluk hidup → います.',
            orderIndex: 3,
          },
        ],
      },
    ],
  },

  // ───── Chapter 4 ─────
  {
    number: 4,
    title: 'Jam berapa sekarang?',
    titleJa: 'いまなんじですか',
    description: 'Belajar membaca jam, menyebutkan waktu, dan menanyakan jadwal kegiatan.',
    orderIndex: 4,
    vocabulary: [
      { word: 'いま', reading: 'いま', meaning: 'sekarang', example: 'いまなんじですか。', exampleMeaning: 'Sekarang jam berapa?' },
      { word: 'じ', reading: 'じ', meaning: 'jam (satuan waktu)', example: 'くじです。', exampleMeaning: 'Jam 9.' },
      { word: 'ふん/ぷん', reading: 'ふん/ぷん', meaning: 'menit', example: 'さんじじゅっぷんです。', exampleMeaning: 'Jam 3 lewat 10 menit.' },
      { word: 'はん', reading: 'はん', meaning: 'setengah (30 menit)', example: 'ごじはんです。', exampleMeaning: 'Jam setengah enam (5:30).' },
      { word: 'ごぜん', reading: 'ごぜん', meaning: 'pagi (AM)', example: 'ごぜんしちじです。', exampleMeaning: 'Jam 7 pagi.' },
      { word: 'ごご', reading: 'ごご', meaning: 'siang/sore (PM)', example: 'ごごさんじです。', exampleMeaning: 'Jam 3 sore.' },
      { word: 'なんじ', reading: 'なんじ', meaning: 'jam berapa', example: 'いまなんじですか。', exampleMeaning: 'Sekarang jam berapa?' },
      { word: 'なんぷん', reading: 'なんぷん', meaning: 'berapa menit', example: 'なんぷんですか。', exampleMeaning: 'Berapa menit?' },
      { word: 'から', reading: 'から', meaning: 'dari (waktu mulai)', example: 'くじからです。', exampleMeaning: 'Mulai jam 9.' },
      { word: 'まで', reading: 'まで', meaning: 'sampai (waktu selesai)', example: 'ごじまでです。', exampleMeaning: 'Sampai jam 5.' },
      { word: 'やすみ', reading: 'やすみ', meaning: 'libur / istirahat', example: 'にちようびはやすみです。', exampleMeaning: 'Hari Minggu adalah libur.' },
      { word: 'ひる', reading: 'ひる', meaning: 'siang hari', example: 'ひるやすみはなんじからですか。', exampleMeaning: 'Istirahat siang mulai jam berapa?' },
    ],
    grammar: [
      {
        pattern: 'いまなんじですか',
        explanation: 'Cara menanyakan waktu. いま = sekarang, なんじ = jam berapa, ですか = kah. Jawab dengan: ～じ（～ふん）です。',
        examples: JSON.stringify([
          { jp: 'A: いまなんじですか。 B: ごじじゅうごふんです。', id: 'A: Sekarang jam berapa? B: Jam 5 lewat 15 menit.' },
          { jp: 'A: かいぎはなんじですか。 B: くじはんです。', id: 'A: Rapatnya jam berapa? B: Jam 9 setengah (9:30).' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'NはNからNまでです',
        explanation: '"から" berarti "dari/mulai" dan "まで" berarti "sampai". Digunakan untuk menyatakan rentang waktu.',
        examples: JSON.stringify([
          { jp: 'ぎんこうはくじからごじまでです。', id: 'Bank buka dari jam 9 sampai jam 5.' },
          { jp: 'じゅぎょうはくじじゅっぷんからじゅういちじまでです。', id: 'Kuliah dari jam 9:10 sampai jam 11.' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'Angka + じ / ふん',
        explanation: 'Cara membaca jam: angka + じ. Cara membaca menit: angka + ふん/ぷん (tergantung angkanya). Khusus: いっぷん(1), にふん(2), さんぷん(3), よんふん(4), ごふん(5), ろっぷん(6), ななふん(7), はっぷん(8), きゅうふん(9), じゅっぷん(10).',
        examples: JSON.stringify([
          { jp: 'いちじ', id: 'jam 1' },
          { jp: 'にじさんじゅっぷん', id: 'jam 2 lewat 30 menit (jam 2:30)' },
          { jp: 'ごじはん', id: 'jam 5 setengah (jam 5:30)' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Membaca Jam dalam Bahasa Jepang',
        type: LessonType.VOCABULARY,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara menyebutkan waktu dalam bahasa Jepang.',
          sections: [
            { title: 'Jam 1-12', content: 'いちじ(1), にじ(2), さんじ(3), よじ(4), ごじ(5), ろくじ(6), しちじ(7), はちじ(8), くじ(9), じゅうじ(10), じゅういちじ(11), じゅうにじ(12)' },
            { title: 'Menit Penting', content: 'じゅっぷん(10), じゅうごふん(15), にじゅっぷん(20), にじゅうごふん(25), さんじゅっぷん/はん(30)' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"ごじはん" berarti jam berapa?',
            options: ['Jam 5:00', 'Jam 5:15', 'Jam 5:30', 'Jam 5:45'],
            correctAnswer: 'Jam 5:30',
            explanation: '"はん" berarti setengah jam (30 menit), jadi ごじはん = 5:30.',
            orderIndex: 1,
          },
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana cara mengucapkan "Jam 9 pagi" dalam bahasa Jepang?',
            options: ['ごごくじ', 'ごぜんくじ', 'くじごぜん', 'ごぜんきゅうじ'],
            correctAnswer: 'ごぜんくじ',
            explanation: '"ごぜん" = pagi (AM), "くじ" = jam 9. Urutan: ごぜん + jam.',
            orderIndex: 2,
          },
          {
            type: ExerciseType.TRANSLATION,
            question: 'Bagaimana cara bertanya "Sekarang jam berapa?"',
            options: ['いまなんですか。', 'いまなんじですか。', 'なんじいまですか。', 'なんじがいまですか。'],
            correctAnswer: 'いまなんじですか。',
            explanation: '"いま" = sekarang, "なんじ" = jam berapa, "ですか" = kah/apakah.',
            orderIndex: 3,
          },
        ],
      },
    ],
  },

  // ───── Chapter 5 ─────
  {
    number: 5,
    title: 'Pergi ke mana?',
    titleJa: 'どこへいきますか',
    description: 'Belajar menyatakan tujuan perjalanan, alat transportasi, dan kegiatan sehari-hari.',
    orderIndex: 5,
    vocabulary: [
      { word: 'いきます', reading: 'いきます', meaning: 'pergi', example: 'がっこうへいきます。', exampleMeaning: 'Pergi ke sekolah.' },
      { word: 'きます', reading: 'きます', meaning: 'datang', example: 'うちへきます。', exampleMeaning: 'Datang ke rumah.' },
      { word: 'かえります', reading: 'かえります', meaning: 'pulang / kembali', example: 'うちへかえります。', exampleMeaning: 'Pulang ke rumah.' },
      { word: 'どこ', reading: 'どこ', meaning: 'di mana / ke mana', example: 'どこへいきますか。', exampleMeaning: 'Ke mana pergi?' },
      { word: 'へ', reading: 'へ', meaning: 'ke (partikel arah)', example: 'えきへいきます。', exampleMeaning: 'Pergi ke stasiun.' },
      { word: 'で', reading: 'で', meaning: 'dengan (partikel alat/cara)', example: 'バスでいきます。', exampleMeaning: 'Pergi dengan bus.' },
      { word: 'バス', reading: 'ばす', meaning: 'bus', example: 'バスでがっこうへいきます。', exampleMeaning: 'Pergi ke sekolah dengan bus.' },
      { word: 'でんしゃ', reading: 'でんしゃ', meaning: 'kereta listrik', example: 'でんしゃでとうきょうへいきます。', exampleMeaning: 'Pergi ke Tokyo dengan kereta.' },
      { word: 'じてんしゃ', reading: 'じてんしゃ', meaning: 'sepeda', example: 'じてんしゃでいきます。', exampleMeaning: 'Pergi dengan sepeda.' },
      { word: 'ひとりで', reading: 'ひとりで', meaning: 'sendirian', example: 'ひとりでいきます。', exampleMeaning: 'Pergi sendirian.' },
      { word: 'いっしょに', reading: 'いっしょに', meaning: 'bersama-sama', example: 'いっしょにいきましょう。', exampleMeaning: 'Mari pergi bersama.' },
      { word: 'いつ', reading: 'いつ', meaning: 'kapan', example: 'いつきますか。', exampleMeaning: 'Kapan datang?' },
    ],
    grammar: [
      {
        pattern: 'NへV (arah tujuan)',
        explanation: '"へ" adalah partikel yang menunjukkan arah/tujuan. Digunakan bersama kata kerja pergerakan seperti いきます、きます、かえります.',
        examples: JSON.stringify([
          { jp: 'がっこうへいきます。', id: 'Pergi ke sekolah.' },
          { jp: 'うちへかえります。', id: 'Pulang ke rumah.' },
          { jp: 'にほんへきます。', id: 'Datang ke Jepang.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'NでV (alat transportasi)',
        explanation: '"で" digunakan untuk menunjukkan alat atau cara melakukan sesuatu, termasuk alat transportasi.',
        examples: JSON.stringify([
          { jp: 'バスでいきます。', id: 'Pergi dengan bus.' },
          { jp: 'じてんしゃできます。', id: 'Datang dengan sepeda.' },
          { jp: 'あるいていきます。', id: 'Pergi dengan berjalan kaki.' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: '～ましょう / ～ませんか',
        explanation: '"～ましょう" berarti "Mari kita..." (ajakan). "～ませんか" berarti "Apakah kamu mau...?" (tawaran/ajakan sopan).',
        examples: JSON.stringify([
          { jp: 'いっしょにいきましょう。', id: 'Mari kita pergi bersama.' },
          { jp: 'コーヒーをのみませんか。', id: 'Apakah kamu mau minum kopi?' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Kata Kerja Pergerakan & Transportasi',
        type: LessonType.VOCABULARY,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari kata kerja pergerakan dan cara menyebutkan alat transportasi.',
          sections: [
            { title: 'Kata Kerja Pergerakan', content: 'いきます(pergi), きます(datang), かえります(pulang)' },
            { title: 'Transportasi', content: 'バス(bus), でんしゃ(kereta), じてんしゃ(sepeda), タクシー(taksi), ひこうき(pesawat)' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Partikel apa yang digunakan untuk menunjukkan alat transportasi?',
            options: ['に', 'へ', 'で', 'を'],
            correctAnswer: 'で',
            explanation: '"で" digunakan untuk menunjukkan cara atau alat, termasuk transportasi. Contoh: バスでいきます。',
            orderIndex: 1,
          },
          {
            type: ExerciseType.TRANSLATION,
            question: 'Terjemahkan: "Mari kita pergi bersama."',
            options: ['いっしょにいきましょう。', 'いっしょにいきますか。', 'いっしょにいきません。', 'ひとりでいきましょう。'],
            correctAnswer: 'いっしょにいきましょう。',
            explanation: '"いっしょに" = bersama-sama, "いきましょう" = mari kita pergi.',
            orderIndex: 2,
          },
        ],
      },
    ],
  },

  // ───── Chapter 6 ─────
  {
    number: 6,
    title: 'Mau makan apa?',
    titleJa: 'なにをたべますか',
    description: 'Belajar kata kerja transitif, partikel を, dan kosakata makanan dan minuman.',
    orderIndex: 6,
    vocabulary: [
      { word: 'たべます', reading: 'たべます', meaning: 'makan', example: 'なにをたべますか。', exampleMeaning: 'Mau makan apa?' },
      { word: 'のみます', reading: 'のみます', meaning: 'minum', example: 'みずをのみます。', exampleMeaning: 'Minum air.' },
      { word: 'をよみます', reading: 'よみます', meaning: 'membaca', example: 'ほんをよみます。', exampleMeaning: 'Membaca buku.' },
      { word: 'かきます', reading: 'かきます', meaning: 'menulis', example: 'てがみをかきます。', exampleMeaning: 'Menulis surat.' },
      { word: 'みます', reading: 'みます', meaning: 'melihat / menonton', example: 'えいがをみます。', exampleMeaning: 'Menonton film.' },
      { word: 'ごはん', reading: 'ごはん', meaning: 'nasi / makan', example: 'あさごはんをたべます。', exampleMeaning: 'Makan nasi (sarapan).' },
      { word: 'パン', reading: 'ぱん', meaning: 'roti', example: 'あさはパンをたべます。', exampleMeaning: 'Pagi makan roti.' },
      { word: 'さかな', reading: 'さかな', meaning: 'ikan', example: 'さかなをたべます。', exampleMeaning: 'Makan ikan.' },
      { word: 'みず', reading: 'みず', meaning: 'air', example: 'みずをのみます。', exampleMeaning: 'Minum air.' },
      { word: 'おちゃ', reading: 'おちゃ', meaning: 'teh (Jepang)', example: 'おちゃをのみます。', exampleMeaning: 'Minum teh.' },
      { word: 'コーヒー', reading: 'こーひー', meaning: 'kopi', example: 'まいあさコーヒーをのみます。', exampleMeaning: 'Setiap pagi minum kopi.' },
      { word: 'えいが', reading: 'えいが', meaning: 'film', example: 'えいがをみます。', exampleMeaning: 'Menonton film.' },
      { word: 'おんがく', reading: 'おんがく', meaning: 'musik', example: 'おんがくをききます。', exampleMeaning: 'Mendengarkan musik.' },
    ],
    grammar: [
      {
        pattern: 'NをV (objek langsung)',
        explanation: '"を" adalah partikel yang menandai objek langsung dari kata kerja transitif. Kata kerja transitif membutuhkan objek untuk melengkapi maknanya.',
        examples: JSON.stringify([
          { jp: 'ごはんをたべます。', id: 'Makan nasi.' },
          { jp: 'コーヒーをのみます。', id: 'Minum kopi.' },
          { jp: 'えいがをみます。', id: 'Menonton film.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'V-ます / V-ません / V-ましたか',
        explanation: 'Bentuk sopan kata kerja: ます (non-lampau positif), ません (non-lampau negatif), ました (lampau positif), ませんでした (lampau negatif), ますか (tanya).',
        examples: JSON.stringify([
          { jp: 'コーヒーをのみます。', id: 'Minum kopi. (kebiasaan/akan datang)' },
          { jp: 'コーヒーをのみません。', id: 'Tidak minum kopi.' },
          { jp: 'コーヒーをのみましたか。', id: 'Apakah sudah minum kopi?' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'NとN (dan)',
        explanation: '"と" digunakan untuk menghubungkan kata benda yang disebutkan bersamaan. Hanya untuk kata benda, bukan kata kerja atau kata sifat.',
        examples: JSON.stringify([
          { jp: 'コーヒーとおちゃをのみます。', id: 'Minum kopi dan teh.' },
          { jp: 'ごはんとさかなをたべます。', id: 'Makan nasi dan ikan.' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Makanan, Minuman & Kata Kerja',
        type: LessonType.VOCABULARY,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari kosakata makanan dan minuman beserta kata kerja transitif dasar.',
          sections: [
            { title: 'Makanan', content: 'ごはん(nasi), パン(roti), さかな(ikan), にく(daging), やさい(sayuran)' },
            { title: 'Minuman', content: 'みず(air), おちゃ(teh), コーヒー(kopi), ジュース(jus), ぎゅうにゅう(susu)' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Partikel apa yang digunakan setelah objek kata kerja?',
            options: ['は', 'が', 'を', 'に'],
            correctAnswer: 'を',
            explanation: '"を" (wo) digunakan untuk menandai objek langsung dari kata kerja transitif.',
            orderIndex: 1,
          },
          {
            type: ExerciseType.TRANSLATION,
            question: 'Terjemahkan: "Saya minum kopi dan teh."',
            options: ['コーヒーとおちゃをのみます。', 'コーヒーやおちゃをのみます。', 'コーヒーもおちゃをのみます。', 'コーヒーでおちゃをのみます。'],
            correctAnswer: 'コーヒーとおちゃをのみます。',
            explanation: '"と" menghubungkan dua benda yang disebutkan bersamaan. を adalah partikel objek.',
            orderIndex: 2,
          },
        ],
      },
    ],
  },

  // ───── Chapter 7 ─────
  {
    number: 7,
    title: 'Kata Sifat',
    titleJa: 'あのたてものはなんですか',
    description: 'Belajar menggunakan kata sifat い (i-adjective) dan な (na-adjective) untuk mendeskripsikan benda dan keadaan.',
    orderIndex: 7,
    vocabulary: [
      { word: 'おおきい', reading: 'おおきい', meaning: 'besar', example: 'おおきいたてものです。', exampleMeaning: 'Bangunan yang besar.' },
      { word: 'ちいさい', reading: 'ちいさい', meaning: 'kecil', example: 'ちいさいねこです。', exampleMeaning: 'Kucing yang kecil.' },
      { word: 'あたらしい', reading: 'あたらしい', meaning: 'baru', example: 'あたらしいくるまです。', exampleMeaning: 'Mobil baru.' },
      { word: 'ふるい', reading: 'ふるい', meaning: 'lama / tua (benda)', example: 'ふるいほんです。', exampleMeaning: 'Buku lama.' },
      { word: 'たかい', reading: 'たかい', meaning: 'mahal / tinggi', example: 'このくるまはたかいです。', exampleMeaning: 'Mobil ini mahal.' },
      { word: 'やすい', reading: 'やすい', meaning: 'murah', example: 'やすいレストランです。', exampleMeaning: 'Restoran yang murah.' },
      { word: 'きれい', reading: 'きれい', meaning: 'cantik / bersih (na-adj)', example: 'きれいなまちです。', exampleMeaning: 'Kota yang indah.' },
      { word: 'しずか', reading: 'しずか', meaning: 'tenang / sunyi (na-adj)', example: 'しずかなへやです。', exampleMeaning: 'Kamar yang tenang.' },
      { word: 'にぎやか', reading: 'にぎやか', meaning: 'ramai / meriah (na-adj)', example: 'にぎやかなまちです。', exampleMeaning: 'Kota yang ramai.' },
      { word: 'おいしい', reading: 'おいしい', meaning: 'enak / lezat', example: 'このりょうりはおいしいです。', exampleMeaning: 'Masakan ini enak.' },
      { word: 'まずい', reading: 'まずい', meaning: 'tidak enak', example: 'このりょうりはまずいです。', exampleMeaning: 'Masakan ini tidak enak.' },
      { word: 'おもしろい', reading: 'おもしろい', meaning: 'menarik / lucu', example: 'おもしろいえいがです。', exampleMeaning: 'Film yang menarik.' },
    ],
    grammar: [
      {
        pattern: 'い形容詞 (i-adjective)',
        explanation: 'Kata sifat yang berakhiran "い". Dapat langsung memodifikasi kata benda (adj + N) atau menjadi predikat (NはAdjです). Bentuk negatif: ganti い → くない.',
        examples: JSON.stringify([
          { jp: 'おおきいたてものです。', id: 'Bangunan yang besar.' },
          { jp: 'このほんはおもしろいです。', id: 'Buku ini menarik.' },
          { jp: 'このほんはおもしろくないです。', id: 'Buku ini tidak menarik.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'な形容詞 (na-adjective)',
        explanation: 'Kata sifat yang membutuhkan "な" ketika memodifikasi kata benda (adj + な + N). Bentuk predikat: NはAdjです. Bentuk negatif: AdjではありませんまたはAdjじゃありません.',
        examples: JSON.stringify([
          { jp: 'きれいなまちです。', id: 'Kota yang indah.' },
          { jp: 'このまちはしずかです。', id: 'Kota ini tenang.' },
          { jp: 'このまちはしずかではありません。', id: 'Kota ini tidak tenang.' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'どんなN (N yang bagaimana)',
        explanation: '"どんな" berarti "apa jenis..." atau "bagaimana..." dan digunakan untuk menanyakan kualitas atau sifat sesuatu.',
        examples: JSON.stringify([
          { jp: 'どんなまちですか。 ─ しずかなまちです。', id: 'Kota seperti apa? ─ Kota yang tenang.' },
          { jp: 'どんなほんがすきですか。', id: 'Buku seperti apa yang kamu suka?' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Kata Sifat い dan な',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Bahasa Jepang memiliki dua jenis kata sifat: i-adjective (berakhiran い) dan na-adjective.',
          sections: [
            { title: 'i-adjective', content: 'Berakhiran い: おおきい, ちいさい, たかい, やすい, おいしい, おもしろい' },
            { title: 'na-adjective', content: 'Butuh な sebelum kata benda: きれいな, しずかな, にぎやかな, べんりな' },
          ],
        }),
        xpReward: 25,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"きれい" termasuk jenis kata sifat apa?',
            options: ['i-adjective (い形容詞)', 'na-adjective (な形容詞)', 'Keduanya', 'Bukan kata sifat'],
            correctAnswer: 'na-adjective (な形容詞)',
            explanation: '"きれい" berakhiran "い" tetapi BUKAN i-adjective. Ini adalah na-adjective: きれいなまち (bukan きれいいまち).',
            orderIndex: 1,
          },
          {
            type: ExerciseType.FILL_BLANK,
            question: '"Kota yang tenang" dalam bahasa Jepang: "しずか___まちです。"',
            options: ['い', 'な', 'の', 'を'],
            correctAnswer: 'な',
            explanation: '"しずか" adalah na-adjective, jadi membutuhkan "な" sebelum kata benda: しずかなまち.',
            orderIndex: 2,
          },
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana bentuk negatif "おいしい" (enak)?',
            options: ['おいしくありません', 'おいしではありません', 'おいしじゃないです', 'おいしないです'],
            correctAnswer: 'おいしくありません',
            explanation: 'i-adjective: ganti い → くない/くありません. おいしい → おいしくない/おいしくありません.',
            orderIndex: 3,
          },
        ],
      },
    ],
  },

  // ───── Chapter 8 ─────
  {
    number: 8,
    title: 'Suka apa?',
    titleJa: 'なにがすきですか',
    description: 'Mengekspresikan kesukaan, ketidaksukaan, kemampuan, dan keinginan.',
    orderIndex: 8,
    vocabulary: [
      { word: 'すき', reading: 'すき', meaning: 'suka (na-adj)', example: 'わたしはすしがすきです。', exampleMeaning: 'Saya suka sushi.' },
      { word: 'きらい', reading: 'きらい', meaning: 'tidak suka / benci (na-adj)', example: 'わたしはなっとうがきらいです。', exampleMeaning: 'Saya tidak suka natto.' },
      { word: 'じょうず', reading: 'じょうず', meaning: 'pandai / ahli (na-adj)', example: 'やまださんはえいごがじょうずです。', exampleMeaning: 'Pak Yamada pandai bahasa Inggris.' },
      { word: 'へた', reading: 'へた', meaning: 'tidak pandai / kurang ahli (na-adj)', example: 'わたしはうたがへたです。', exampleMeaning: 'Saya tidak pandai menyanyi.' },
      { word: 'スポーツ', reading: 'すぽーつ', meaning: 'olahraga', example: 'スポーツがすきですか。', exampleMeaning: 'Apakah kamu suka olahraga?' },
      { word: 'おんがく', reading: 'おんがく', meaning: 'musik', example: 'おんがくがすきです。', exampleMeaning: 'Saya suka musik.' },
      { word: 'りょうり', reading: 'りょうり', meaning: 'masakan / memasak', example: 'りょうりがじょうずですね。', exampleMeaning: 'Pandai memasak ya.' },
      { word: 'どんな', reading: 'どんな', meaning: 'seperti apa / apa jenis', example: 'どんなおんがくがすきですか。', exampleMeaning: 'Musik seperti apa yang kamu suka?' },
      { word: 'よく', reading: 'よく', meaning: 'sering / dengan baik', example: 'よくえいがをみます。', exampleMeaning: 'Sering menonton film.' },
      { word: 'ときどき', reading: 'ときどき', meaning: 'kadang-kadang', example: 'ときどきにほんごをべんきょうします。', exampleMeaning: 'Kadang-kadang belajar bahasa Jepang.' },
      { word: 'あまり～ない', reading: 'あまり～ない', meaning: 'tidak terlalu / jarang', example: 'あまりすきじゃないです。', exampleMeaning: 'Tidak terlalu suka.' },
      { word: 'ぜんぜん～ない', reading: 'ぜんぜん～ない', meaning: 'sama sekali tidak', example: 'ぜんぜんすきじゃないです。', exampleMeaning: 'Sama sekali tidak suka.' },
    ],
    grammar: [
      {
        pattern: 'NがすきですかNがきらいです',
        explanation: '"が" digunakan untuk menandai objek dari kata sifat perasaan (すき、きらい、じょうず、へた). Berbeda dengan bahasa Indonesia yang menggunakan subjek.',
        examples: JSON.stringify([
          { jp: 'わたしはすしがすきです。', id: 'Saya suka sushi.' },
          { jp: 'なにがすきですか。', id: 'Apa yang kamu suka?' },
          { jp: 'スポーツがきらいです。', id: 'Tidak suka olahraga.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'よく/ときどき/あまり～ない/ぜんぜん～ない',
        explanation: 'Kata keterangan frekuensi: よく(sering), ときどき(kadang), あまり+negatif(tidak terlalu), ぜんぜん+negatif(sama sekali tidak).',
        examples: JSON.stringify([
          { jp: 'よくえいがをみます。', id: 'Sering menonton film.' },
          { jp: 'ときどきりょうりをします。', id: 'Kadang-kadang memasak.' },
          { jp: 'あまりテレビをみません。', id: 'Tidak terlalu sering nonton TV.' },
          { jp: 'ぜんぜんたべません。', id: 'Sama sekali tidak makan.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Mengekspresikan Kesukaan',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara mengekspresikan kesukaan dan ketidaksukaan dalam bahasa Jepang.',
          sections: [
            { title: 'Kesukaan', content: 'NがすきですかN (Saya suka N)' },
            { title: 'Ketidaksukaan', content: 'NがきらいですかN (Saya tidak suka N)' },
            { title: 'Kepandaian', content: 'NがじょうずですかNがへたです (Pandai/tidak pandai N)' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Partikel apa yang digunakan setelah objek kata sifat perasaan (すき、きらい)?',
            options: ['を', 'は', 'が', 'に'],
            correctAnswer: 'が',
            explanation: '"が" digunakan untuk menandai objek dari kata sifat perasaan: わたしはすしがすきです。',
            orderIndex: 1,
          },
          {
            type: ExerciseType.TRANSLATION,
            question: 'Bagaimana cara mengucapkan "Saya tidak terlalu suka olahraga"?',
            options: ['スポーツがぜんぜんすきじゃないです。', 'スポーツがあまりすきじゃないです。', 'スポーツがよくすきじゃないです。', 'スポーツがときどきすきじゃないです。'],
            correctAnswer: 'スポーツがあまりすきじゃないです。',
            explanation: '"あまり～ない" berarti "tidak terlalu". Harus digunakan dengan bentuk negatif.',
            orderIndex: 2,
          },
        ],
      },
    ],
  },

  // ───── Chapters 9-25 (abbreviated but complete) ─────
  {
    number: 9,
    title: 'Kata Kerja Masu & Jadwal Harian',
    titleJa: 'まいにちなにをしますか',
    description: 'Memperdalam penggunaan bentuk ます kata kerja dan menyatakan rutinitas harian.',
    orderIndex: 9,
    vocabulary: [
      { word: 'おきます', reading: 'おきます', meaning: 'bangun tidur', example: 'ろくじにおきます。', exampleMeaning: 'Bangun jam 6.' },
      { word: 'ねます', reading: 'ねます', meaning: 'tidur', example: 'じゅうじにねます。', exampleMeaning: 'Tidur jam 10.' },
      { word: 'しごとをします', reading: 'しごとをします', meaning: 'bekerja', example: 'かいしゃでしごとをします。', exampleMeaning: 'Bekerja di kantor.' },
      { word: 'べんきょうします', reading: 'べんきょうします', meaning: 'belajar', example: 'まいにちにほんごをべんきょうします。', exampleMeaning: 'Setiap hari belajar bahasa Jepang.' },
      { word: 'まいにち', reading: 'まいにち', meaning: 'setiap hari', example: 'まいにちにほんごをべんきょうします。', exampleMeaning: 'Setiap hari belajar bahasa Jepang.' },
      { word: 'まいあさ', reading: 'まいあさ', meaning: 'setiap pagi', example: 'まいあさコーヒーをのみます。', exampleMeaning: 'Setiap pagi minum kopi.' },
      { word: 'まいばん', reading: 'まいばん', meaning: 'setiap malam', example: 'まいばんテレビをみます。', exampleMeaning: 'Setiap malam nonton TV.' },
      { word: 'はやい', reading: 'はやい', meaning: 'cepat / awal', example: 'はやくおきます。', exampleMeaning: 'Bangun pagi-pagi.' },
      { word: 'おそい', reading: 'おそい', meaning: 'lambat / terlambat', example: 'おそくかえります。', exampleMeaning: 'Pulang terlambat.' },
      { word: 'シャワー', reading: 'しゃわー', meaning: 'mandi (shower)', example: 'あさシャワーをあびます。', exampleMeaning: 'Pagi mandi shower.' },
    ],
    grammar: [
      {
        pattern: 'まいにち/まいあさ + V (rutinitas)',
        explanation: 'Kata keterangan waktu frekuensi diletakkan di awal atau sebelum kata kerja.',
        examples: JSON.stringify([
          { jp: 'まいにちにほんごをべんきょうします。', id: 'Setiap hari belajar bahasa Jepang.' },
          { jp: 'まいあさろくじにおきます。', id: 'Setiap pagi bangun jam 6.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'それから (kemudian / lalu)',
        explanation: '"それから" digunakan untuk menunjukkan urutan kegiatan, berarti "kemudian" atau "lalu".',
        examples: JSON.stringify([
          { jp: 'シャワーをあびます。それからごはんをたべます。', id: 'Mandi shower. Kemudian makan.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Rutinitas Harian',
        type: LessonType.CONVERSATION,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara mendeskripsikan rutinitas harian dalam bahasa Jepang.',
          sections: [
            { title: 'Rutinitas Pagi', content: 'おきます → シャワーをあびます → あさごはんをたべます → がっこうへいきます' },
            { title: 'Rutinitas Malam', content: 'うちへかえります → ばんごはんをたべます → テレビをみます → ねます' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"まいにち" berarti?',
            options: ['setiap pagi', 'setiap malam', 'setiap hari', 'setiap minggu'],
            correctAnswer: 'setiap hari',
            explanation: '"まいにち" (mainichi) berarti "setiap hari". まいあさ=setiap pagi, まいばん=setiap malam.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 10,
    title: 'Berbelanja',
    titleJa: 'かいものをします',
    description: 'Belajar kosakata berbelanja, menanyakan harga, dan bertransaksi di toko.',
    orderIndex: 10,
    vocabulary: [
      { word: 'いくら', reading: 'いくら', meaning: 'berapa harganya', example: 'これはいくらですか。', exampleMeaning: 'Ini berapa harganya?' },
      { word: 'えん', reading: 'えん', meaning: 'yen (mata uang Jepang)', example: 'せんえんです。', exampleMeaning: 'Seribu yen.' },
      { word: 'ください', reading: 'ください', meaning: 'tolong berikan / minta', example: 'これをください。', exampleMeaning: 'Tolong berikan yang ini.' },
      { word: 'みせ', reading: 'みせ', meaning: 'toko', example: 'このみせはやすいです。', exampleMeaning: 'Toko ini murah.' },
      { word: 'スーパー', reading: 'すーぱー', meaning: 'supermarket', example: 'スーパーでかいものします。', exampleMeaning: 'Belanja di supermarket.' },
      { word: 'かいます', reading: 'かいます', meaning: 'membeli', example: 'ほんをかいます。', exampleMeaning: 'Membeli buku.' },
      { word: 'うります', reading: 'うります', meaning: 'menjual', example: 'このみせはやさいをうります。', exampleMeaning: 'Toko ini menjual sayuran.' },
      { word: 'おかね', reading: 'おかね', meaning: 'uang', example: 'おかねがありません。', exampleMeaning: 'Tidak punya uang.' },
      { word: 'ひとつ', reading: 'ひとつ', meaning: 'satu (buah)', example: 'りんごをひとつください。', exampleMeaning: 'Tolong satu apel.' },
      { word: 'ふたつ', reading: 'ふたつ', meaning: 'dua (buah)', example: 'みかんをふたつください。', exampleMeaning: 'Tolong dua jeruk.' },
    ],
    grammar: [
      {
        pattern: 'Nをください',
        explanation: '"ください" digunakan untuk meminta sesuatu secara sopan. Pola: N + を + ください.',
        examples: JSON.stringify([
          { jp: 'これをふたつください。', id: 'Tolong berikan dua yang ini.' },
          { jp: 'みずをください。', id: 'Tolong berikan air.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'Angka Jepang Asli (ひとつ～とお)',
        explanation: 'Angka asli Jepang untuk menghitung benda umum: ひとつ(1), ふたつ(2), みっつ(3), よっつ(4), いつつ(5), むっつ(6), ななつ(7), やっつ(8), ここのつ(9), とお(10).',
        examples: JSON.stringify([
          { jp: 'りんごをみっつください。', id: 'Tolong tiga apel.' },
          { jp: 'コーヒーをふたつください。', id: 'Tolong dua kopi.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Berbelanja di Jepang',
        type: LessonType.CONVERSATION,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara berbelanja dan bertransaksi dalam bahasa Jepang.',
          sections: [
            { title: 'Menanyakan Harga', content: 'これはいくらですか。 (Ini berapa harganya?)' },
            { title: 'Meminta Barang', content: 'これをひとつください。 (Tolong satu yang ini.)' },
          ],
        }),
        xpReward: 20,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana cara bertanya "Ini berapa harganya?" dalam bahasa Jepang?',
            options: ['これはなんですか。', 'これはいくらですか。', 'これはいつですか。', 'これはどこですか。'],
            correctAnswer: 'これはいくらですか。',
            explanation: '"いくら" berarti "berapa harganya". これはいくらですか = Ini berapa harganya?',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 11,
    title: 'Kata Kerja Bentuk Te',
    titleJa: 'てフォーム',
    description: 'Belajar bentuk て dari kata kerja dan penggunaannya untuk permintaan, izin, dan larangan.',
    orderIndex: 11,
    vocabulary: [
      { word: 'てください', reading: 'てください', meaning: 'tolong lakukan ~', example: 'みてください。', exampleMeaning: 'Tolong lihat.' },
      { word: 'てもいいですか', reading: 'てもいいですか', meaning: 'bolehkah saya ~?', example: 'はいってもいいですか。', exampleMeaning: 'Bolehkah saya masuk?' },
      { word: 'てはいけません', reading: 'てはいけません', meaning: 'tidak boleh ~', example: 'ここでたべてはいけません。', exampleMeaning: 'Di sini tidak boleh makan.' },
      { word: 'あけます', reading: 'あけます', meaning: 'membuka', example: 'まどをあけてください。', exampleMeaning: 'Tolong buka jendelanya.' },
      { word: 'しめます', reading: 'しめます', meaning: 'menutup', example: 'ドアをしめてください。', exampleMeaning: 'Tolong tutup pintunya.' },
      { word: 'まって', reading: 'まって', meaning: 'tunggu (bentuk て)', example: 'ちょっとまってください。', exampleMeaning: 'Tolong tunggu sebentar.' },
      { word: 'ちょっと', reading: 'ちょっと', meaning: 'sebentar / sedikit', example: 'ちょっとまってください。', exampleMeaning: 'Tolong tunggu sebentar.' },
      { word: 'もう一度', reading: 'もういちど', meaning: 'sekali lagi', example: 'もういちどいってください。', exampleMeaning: 'Tolong katakan sekali lagi.' },
      { word: 'ゆっくり', reading: 'ゆっくり', meaning: 'pelan-pelan', example: 'ゆっくりはなしてください。', exampleMeaning: 'Tolong bicara pelan-pelan.' },
    ],
    grammar: [
      {
        pattern: 'V-てください',
        explanation: 'Bentuk permintaan sopan. Tambahkan "ください" setelah bentuk て kata kerja. Gunakan "V-ないでください" untuk melarang.',
        examples: JSON.stringify([
          { jp: 'ちょっとまってください。', id: 'Tolong tunggu sebentar.' },
          { jp: 'もういちどいってください。', id: 'Tolong katakan sekali lagi.' },
          { jp: 'ここでたばこをすわないでください。', id: 'Tolong jangan merokok di sini.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'V-てもいいですか',
        explanation: 'Meminta izin: "Bolehkah saya...?" Jawaban setuju: はい、いいです/どうぞ. Jawaban tidak setuju: ちょっと…/それはちょっと…',
        examples: JSON.stringify([
          { jp: 'ここにすわってもいいですか。', id: 'Bolehkah saya duduk di sini?' },
          { jp: 'しゃしんをとってもいいですか。', id: 'Bolehkah saya mengambil foto?' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'V-てはいけません',
        explanation: 'Larangan: "Tidak boleh...". Digunakan untuk aturan atau larangan.',
        examples: JSON.stringify([
          { jp: 'ここでたべてはいけません。', id: 'Di sini tidak boleh makan.' },
          { jp: 'じゅぎょうちゅうにでんわをつかってはいけません。', id: 'Saat kuliah tidak boleh menggunakan HP.' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Bentuk て Kata Kerja',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Bentuk て adalah salah satu bentuk terpenting dalam bahasa Jepang.',
          sections: [
            { title: 'Aturan Pembentukan', content: 'Grup 1: く→いて, ぐ→いで, む/ぬ/ぶ→んで, う/つ/る→って, す→して. Grup 2: ます→て. Tidak beraturan: する→して, くる→きて.' },
            { title: 'Penggunaan', content: 'V-てください (permintaan), V-てもいいですか (izin), V-てはいけません (larangan)' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana cara mengucapkan "Tolong tunggu sebentar" dalam bahasa Jepang?',
            options: ['ちょっとまてください。', 'ちょっとまちください。', 'ちょっとまってください。', 'ちょっとまいてください。'],
            correctAnswer: 'ちょっとまってください。',
            explanation: '"まちます" (menunggu) → bentuk て = "まって". Jadi: ちょっとまってください。',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 12,
    title: 'Kata Sifat Bentuk Te & Penghubung',
    titleJa: 'どんなところですか',
    description: 'Belajar menggabungkan kata sifat dan mendeskripsikan tempat secara lebih rinci.',
    orderIndex: 12,
    vocabulary: [
      { word: 'ゆうめい', reading: 'ゆうめい', meaning: 'terkenal / famous (na-adj)', example: 'ゆうめいなまちです。', exampleMeaning: 'Kota yang terkenal.' },
      { word: 'べんり', reading: 'べんり', meaning: 'praktis / nyaman (na-adj)', example: 'べんりなところです。', exampleMeaning: 'Tempat yang nyaman.' },
      { word: 'ふべん', reading: 'ふべん', meaning: 'tidak praktis / tidak nyaman (na-adj)', example: 'このまちはふべんです。', exampleMeaning: 'Kota ini tidak nyaman.' },
      { word: 'たのしい', reading: 'たのしい', meaning: 'menyenangkan', example: 'たのしいりょこうでした。', exampleMeaning: 'Perjalanan yang menyenangkan.' },
      { word: 'さびしい', reading: 'さびしい', meaning: 'sepi / kesepian', example: 'さびしいところです。', exampleMeaning: 'Tempat yang sepi.' },
      { word: 'ひろい', reading: 'ひろい', meaning: 'luas / lebar', example: 'ひろいこうえんです。', exampleMeaning: 'Taman yang luas.' },
      { word: 'せまい', reading: 'せまい', meaning: 'sempit', example: 'へやがせまいです。', exampleMeaning: 'Kamarnya sempit.' },
      { word: 'きたない', reading: 'きたない', meaning: 'kotor', example: 'きたないへやです。', exampleMeaning: 'Kamar yang kotor.' },
    ],
    grammar: [
      {
        pattern: 'い形容詞て / な形容詞で (penghubung)',
        explanation: 'Untuk menghubungkan kata sifat: i-adj ganti い→くて, na-adj tambah で. Digunakan untuk menyebutkan beberapa sifat sekaligus.',
        examples: JSON.stringify([
          { jp: 'このまちはひろくてきれいです。', id: 'Kota ini luas dan indah.' },
          { jp: 'このへやはしずかできれいです。', id: 'Kamar ini tenang dan bersih.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'どんなところですか',
        explanation: '"どんな" = "seperti apa / bagaimana". Digunakan untuk menanyakan karakteristik suatu tempat.',
        examples: JSON.stringify([
          { jp: 'A: おおさかはどんなところですか。 B: にぎやかでおもしろいところです。', id: 'A: Osaka itu seperti apa? B: Tempat yang ramai dan menarik.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Mendeskripsikan Tempat',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara menggabungkan kata sifat untuk mendeskripsikan tempat.',
          sections: [
            { title: 'Penghubung i-adjective', content: 'おもしろい→おもしろくて (dan)' },
            { title: 'Penghubung na-adjective', content: 'きれい→きれいで (dan)' },
          ],
        }),
        xpReward: 25,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana menggabungkan "besar" (おおきい) dengan kata sifat berikutnya?',
            options: ['おおきいで', 'おおきくて', 'おおきにて', 'おおきなくて'],
            correctAnswer: 'おおきくて',
            explanation: 'i-adjective: ganti い → くて. おおきい → おおきくて.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 13,
    title: 'Pengalaman & Kemampuan',
    titleJa: 'にほんへいったことがありますか',
    description: 'Belajar menyatakan pengalaman (たことがあります) dan kemampuan (ことができます).',
    orderIndex: 13,
    vocabulary: [
      { word: 'ことがあります', reading: 'ことがあります', meaning: 'pernah ~ (pengalaman)', example: 'にほんへいったことがあります。', exampleMeaning: 'Pernah pergi ke Jepang.' },
      { word: 'ことができます', reading: 'ことができます', meaning: 'bisa / mampu ~', example: 'にほんごをはなすことができます。', exampleMeaning: 'Bisa berbicara bahasa Jepang.' },
      { word: 'おんせん', reading: 'おんせん', meaning: 'pemandian air panas', example: 'おんせんにはいったことがあります。', exampleMeaning: 'Pernah masuk onsen.' },
      { word: 'さくら', reading: 'さくら', meaning: 'bunga sakura', example: 'さくらをみたことがあります。', exampleMeaning: 'Pernah melihat bunga sakura.' },
      { word: 'たいへん', reading: 'たいへん', meaning: 'sulit / berat', example: 'にほんごはたいへんです。', exampleMeaning: 'Bahasa Jepang itu sulit.' },
      { word: 'もちろん', reading: 'もちろん', meaning: 'tentu saja', example: 'もちろんわかります。', exampleMeaning: 'Tentu saja mengerti.' },
      { word: 'ざんねん', reading: 'ざんねん', meaning: 'sayang sekali / menyesal', example: 'ざんねんですね。', exampleMeaning: 'Sayang sekali ya.' },
    ],
    grammar: [
      {
        pattern: 'V(た形)ことがあります',
        explanation: 'Menyatakan pengalaman: "Pernah melakukan ~". Gunakan bentuk た (lampau) + ことがあります. Negatif: ことがありません.',
        examples: JSON.stringify([
          { jp: 'ふじさんにのぼったことがあります。', id: 'Pernah mendaki Gunung Fuji.' },
          { jp: 'なっとうをたべたことがありません。', id: 'Belum pernah makan natto.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'V(辞書形)ことができます',
        explanation: 'Menyatakan kemampuan: "Bisa/mampu melakukan ~". Gunakan bentuk kamus + ことができます.',
        examples: JSON.stringify([
          { jp: 'にほんごをはなすことができます。', id: 'Bisa berbicara bahasa Jepang.' },
          { jp: 'ピアノをひくことができません。', id: 'Tidak bisa memainkan piano.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Menyatakan Pengalaman & Kemampuan',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara menyatakan pengalaman dan kemampuan dalam bahasa Jepang.',
          sections: [
            { title: 'Pengalaman', content: 'V(た形)ことがあります - Pernah melakukan sesuatu' },
            { title: 'Kemampuan', content: 'V(辞書形)ことができます - Mampu/bisa melakukan sesuatu' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Pola mana yang digunakan untuk menyatakan "pernah melakukan"?',
            options: ['V-てことがあります', 'V-たことがあります', 'V-ることがあります', 'V-ないことがあります'],
            correctAnswer: 'V-たことがあります',
            explanation: 'Pengalaman menggunakan bentuk た (lampau) + ことがあります.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 14,
    title: 'Menyampaikan Rencana & Niat',
    titleJa: 'なにをするつもりですか',
    description: 'Belajar menyatakan rencana, niat, dan keinginan menggunakan つもり、よてい、たい.',
    orderIndex: 14,
    vocabulary: [
      { word: 'つもりです', reading: 'つもりです', meaning: 'berniat / berencana', example: 'にほんへいくつもりです。', exampleMeaning: 'Berencana pergi ke Jepang.' },
      { word: 'よてい', reading: 'よてい', meaning: 'jadwal / rencana', example: 'らいねんのよていはなんですか。', exampleMeaning: 'Apa rencana tahun depan?' },
      { word: 'たいです', reading: 'たいです', meaning: 'ingin ~ (keinginan pembicara)', example: 'にほんへいきたいです。', exampleMeaning: 'Ingin pergi ke Jepang.' },
      { word: 'らいねん', reading: 'らいねん', meaning: 'tahun depan', example: 'らいねんにほんへいきます。', exampleMeaning: 'Tahun depan pergi ke Jepang.' },
      { word: 'らいしゅう', reading: 'らいしゅう', meaning: 'minggu depan', example: 'らいしゅうテストがあります。', exampleMeaning: 'Minggu depan ada ujian.' },
      { word: 'しょうらい', reading: 'しょうらい', meaning: 'masa depan', example: 'しょうらいなにになりたいですか。', exampleMeaning: 'Di masa depan ingin jadi apa?' },
      { word: 'ゆめ', reading: 'ゆめ', meaning: 'mimpi / cita-cita', example: 'わたしのゆめはいしゃになることです。', exampleMeaning: 'Cita-cita saya adalah menjadi dokter.' },
    ],
    grammar: [
      {
        pattern: 'V(辞書形)つもりです',
        explanation: 'Menyatakan niat/rencana: "Berniat untuk ~". Gunakan bentuk kamus + つもりです. Negatif: V-ないつもりです.',
        examples: JSON.stringify([
          { jp: 'らいねんにほんへいくつもりです。', id: 'Tahun depan berencana pergi ke Jepang.' },
          { jp: 'たばこをすわないつもりです。', id: 'Berencana tidak merokok.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'V(ます形-ます)たいです',
        explanation: 'Menyatakan keinginan pembicara: "Ingin ~". Lepas ます dari bentuk ます, tambahkan たい. Hanya untuk keinginan diri sendiri.',
        examples: JSON.stringify([
          { jp: 'コーヒーがのみたいです。', id: 'Ingin minum kopi.' },
          { jp: 'にほんへいきたいです。', id: 'Ingin pergi ke Jepang.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Rencana & Keinginan',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara menyatakan rencana dan keinginan.',
          sections: [
            { title: 'Niat (つもり)', content: 'V辞書形 + つもりです = Berencana untuk...' },
            { title: 'Keinginan (たい)', content: 'V-masu stem + たいです = Ingin...' },
          ],
        }),
        xpReward: 25,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bagaimana cara mengucapkan "Ingin makan sushi"?',
            options: ['すしをたべるつもりです。', 'すしをたべたいです。', 'すしがたべることです。', 'すしをたべてたいです。'],
            correctAnswer: 'すしをたべたいです。',
            explanation: '"たい" digunakan untuk menyatakan keinginan. たべます → たべたいです.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 15,
    title: 'Kata Kerja Bentuk Kamus & Potensi',
    titleJa: 'かんじがよめますか',
    description: 'Belajar bentuk potensi (potential form) kata kerja untuk menyatakan kemampuan.',
    orderIndex: 15,
    vocabulary: [
      { word: 'よめます', reading: 'よめます', meaning: 'bisa membaca (potential)', example: 'かんじがよめますか。', exampleMeaning: 'Bisa membaca kanji?' },
      { word: 'かけます', reading: 'かけます', meaning: 'bisa menulis (potential)', example: 'ひらがながかけます。', exampleMeaning: 'Bisa menulis hiragana.' },
      { word: 'はなせます', reading: 'はなせます', meaning: 'bisa berbicara (potential)', example: 'えいごがはなせますか。', exampleMeaning: 'Bisa berbicara bahasa Inggris?' },
      { word: 'およげます', reading: 'およげます', meaning: 'bisa berenang (potential)', example: 'およげます。', exampleMeaning: 'Bisa berenang.' },
      { word: 'うんてん', reading: 'うんてん', meaning: 'mengemudi', example: 'くるまをうんてんできます。', exampleMeaning: 'Bisa mengemudi mobil.' },
      { word: 'もちます', reading: 'もちます', meaning: 'memegang / membawa', example: 'にもつをもちます。', exampleMeaning: 'Membawa barang bawaan.' },
      { word: 'むずかしい', reading: 'むずかしい', meaning: 'sulit / susah', example: 'かんじはむずかしいです。', exampleMeaning: 'Kanji itu sulit.' },
      { word: 'やさしい', reading: 'やさしい', meaning: 'mudah / baik hati', example: 'このもんだいはやさしいです。', exampleMeaning: 'Soal ini mudah.' },
    ],
    grammar: [
      {
        pattern: 'Bentuk Potensi (potential form)',
        explanation: 'Menyatakan kemampuan. Grup 1: ganti う→える (かく→かける). Grup 2: ganti る→られる (たべる→たべられる). Tidak beraturan: する→できる, くる→こられる.',
        examples: JSON.stringify([
          { jp: 'かんじがよめます。', id: 'Bisa membaca kanji.' },
          { jp: 'にほんごがはなせます。', id: 'Bisa berbicara bahasa Jepang.' },
          { jp: 'りょうりができます。', id: 'Bisa memasak.' },
        ]),
        orderIndex: 1,
      },
    ],
    lessons: [
      {
        title: 'Bentuk Potensi Kata Kerja',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Bentuk potensi digunakan untuk menyatakan kemampuan.',
          sections: [
            { title: 'Grup 1', content: 'Ganti akhiran う → える: かく→かける, のむ→のめる, はなす→はなせる' },
            { title: 'Grup 2', content: 'Tambahkan られる setelah stem: たべる→たべられる, みる→みられる' },
            { title: 'Irregular', content: 'する→できる, くる→こられる' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bentuk potensi dari "のみます" (minum) adalah?',
            options: ['のみられます', 'のめます', 'のまれます', 'のめられます'],
            correctAnswer: 'のめます',
            explanation: 'のむ adalah kata kerja Grup 1: む → め + ます = のめます.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 16,
    title: 'Kata Kerja Bentuk Pasif',
    titleJa: 'どろぼうにかばんをぬすまれました',
    description: 'Belajar bentuk pasif kata kerja untuk menyatakan sesuatu yang dialami subjek.',
    orderIndex: 16,
    vocabulary: [
      { word: 'られます', reading: 'られます', meaning: 'akhiran pasif', example: 'せんせいにほめられました。', exampleMeaning: 'Dipuji oleh guru.' },
      { word: 'どろぼう', reading: 'どろぼう', meaning: 'pencuri', example: 'どろぼうにかばんをぬすまれました。', exampleMeaning: 'Tas dicuri oleh pencuri.' },
      { word: 'ほめます', reading: 'ほめます', meaning: 'memuji', example: 'せんせいにほめられました。', exampleMeaning: 'Dipuji oleh guru.' },
      { word: 'しかります', reading: 'しかります', meaning: 'memarahi', example: 'おやにしかられました。', exampleMeaning: 'Dimarahi oleh orang tua.' },
      { word: 'つくります', reading: 'つくります', meaning: 'membuat / menciptakan', example: 'このふくはイタリアでつくられました。', exampleMeaning: 'Pakaian ini dibuat di Italia.' },
    ],
    grammar: [
      {
        pattern: 'Bentuk Pasif (passive voice)',
        explanation: 'Menyatakan bahwa subjek mengalami suatu tindakan. Grup 1: ganti う→あれる. Grup 2: tambah られる. Tidak beraturan: する→される, くる→こられる.',
        examples: JSON.stringify([
          { jp: 'わたしはせんせいにほめられました。', id: 'Saya dipuji oleh guru.' },
          { jp: 'このしょうせつはなつめそうせきによってかかれました。', id: 'Novel ini ditulis oleh Natsume Soseki.' },
        ]),
        orderIndex: 1,
      },
    ],
    lessons: [
      {
        title: 'Bentuk Pasif',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Bentuk pasif digunakan ketika subjek mengalami tindakan dari pihak lain.',
          sections: [
            { title: 'Pembentukan', content: 'Grup 1 (う→あれる): かく→かかれる. Grup 2: たべる→たべられる. Tidak beraturan: する→される.' },
          ],
        }),
        xpReward: 35,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bentuk pasif dari "よみます" (membaca) adalah?',
            options: ['よまれます', 'よまります', 'よめられます', 'よみられます'],
            correctAnswer: 'よまれます',
            explanation: 'よむ adalah Grup 1: む → まれ + ます = よまれます.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 17,
    title: 'Kata Kerja Bentuk Kausatif',
    titleJa: 'こどもにそうじをさせます',
    description: 'Belajar bentuk kausatif (causative form) untuk menyatakan membuat/membiarkan seseorang melakukan sesuatu.',
    orderIndex: 17,
    vocabulary: [
      { word: 'させます', reading: 'させます', meaning: 'menyuruh / membiarkan (kausatif)', example: 'こどもにそうじをさせます。', exampleMeaning: 'Menyuruh anak membersihkan.' },
      { word: 'こども', reading: 'こども', meaning: 'anak-anak', example: 'こどもにえをかかせます。', exampleMeaning: 'Menyuruh anak menggambar.' },
      { word: 'しゃちょう', reading: 'しゃちょう', meaning: 'direktur / presiden perusahaan', example: 'しゃちょうはわたしをかいぎにさんかさせました。', exampleMeaning: 'Direktur menyuruh saya ikut rapat.' },
      { word: 'じゆう', reading: 'じゆう', meaning: 'bebas / kebebasan', example: 'じゆうにさせてください。', exampleMeaning: 'Tolong biarkan saya bebas.' },
    ],
    grammar: [
      {
        pattern: 'Bentuk Kausatif',
        explanation: 'Menyatakan "membuat seseorang melakukan" atau "membiarkan seseorang melakukan". Grup 1: う→あせる. Grup 2: る→させる. Tidak beraturan: する→させる, くる→こさせる.',
        examples: JSON.stringify([
          { jp: 'はははわたしにやさいをたべさせます。', id: 'Ibu menyuruh saya makan sayuran.' },
          { jp: 'せんせいはがくせいにほんをよませました。', id: 'Guru menyuruh murid membaca buku.' },
        ]),
        orderIndex: 1,
      },
    ],
    lessons: [
      {
        title: 'Bentuk Kausatif',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Bentuk kausatif digunakan untuk menyatakan bahwa seseorang membuat/menyuruh orang lain melakukan sesuatu.',
          sections: [
            { title: 'Pembentukan', content: 'Grup 1: nomu→nomaseru. Grup 2: taberu→tabesaseru. Irregular: suru→saseru, kuru→kosaseru.' },
          ],
        }),
        xpReward: 35,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bentuk kausatif dari "のみます" adalah?',
            options: ['のまれます', 'のませます', 'のもさせます', 'のみさせます'],
            correctAnswer: 'のませます',
            explanation: 'のむ (Grup 1): む → ませ + ます = のませます (menyuruh minum).',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 18,
    title: 'Kondisi & Hipotesis (たら)',
    titleJa: 'にほんへいったら、なにがしたいですか',
    description: 'Belajar menggunakan たら untuk menyatakan kondisi, hipotesis, dan urutan waktu.',
    orderIndex: 18,
    vocabulary: [
      { word: 'たら', reading: 'たら', meaning: 'jika / kalau / setelah (kondisi)', example: 'にほんへいったら、すしをたべます。', exampleMeaning: 'Kalau pergi ke Jepang, akan makan sushi.' },
      { word: 'もし', reading: 'もし', meaning: 'seandainya / kalau saja', example: 'もしおかねがあったら、りょこうします。', exampleMeaning: 'Kalau ada uang, akan jalan-jalan.' },
      { word: 'どうしますか', reading: 'どうしますか', meaning: 'apa yang akan dilakukan / bagaimana?', example: 'もしなにかあったら、どうしますか。', exampleMeaning: 'Kalau ada apa-apa, apa yang akan dilakukan?' },
      { word: 'やめます', reading: 'やめます', meaning: 'berhenti / berhenti melakukan', example: 'たばこをやめました。', exampleMeaning: 'Berhenti merokok.' },
      { word: 'けっこん', reading: 'けっこん', meaning: 'pernikahan', example: 'けっこんしたら、うちをかいます。', exampleMeaning: 'Kalau menikah, akan beli rumah.' },
    ],
    grammar: [
      {
        pattern: 'V(た形)ら / A(かった)ら',
        explanation: 'Kondisi atau hipotesis: "Kalau / Setelah ~". Dibentuk dari bentuk た + ら.',
        examples: JSON.stringify([
          { jp: 'うちへかえったら、てをあらいます。', id: 'Setelah pulang ke rumah, cuci tangan.' },
          { jp: 'もしおかねがあったら、なにをしますか。', id: 'Kalau ada uang, apa yang akan kamu lakukan?' },
          { jp: 'やすかったら、かいます。', id: 'Kalau murah, akan membeli.' },
        ]),
        orderIndex: 1,
      },
    ],
    lessons: [
      {
        title: 'Kondisi dengan たら',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'たら digunakan untuk menyatakan kondisi, hipotesis, atau urutan kejadian.',
          sections: [
            { title: 'Pembentukan', content: 'Bentuk た + ら: いく→いったら, たべる→たべたら, やすい→やすかったら, きれいだ→きれいだったら.' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"もし時間があったら" berarti apa?',
            options: ['Kalau ada waktu', 'Kalau tidak ada waktu', 'Setelah ada waktu', 'Ketika ada waktu'],
            correctAnswer: 'Kalau ada waktu',
            explanation: '"もし～たら" = seandainya / kalau. あったら = ada (kondisi). Jadi: Kalau ada waktu.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 19,
    title: 'Kondisi & Hipotesis (ば・なら)',
    titleJa: 'はやくいけば、まにあいます',
    description: 'Belajar menggunakan ば dan なら sebagai bentuk kondisional alternatif.',
    orderIndex: 19,
    vocabulary: [
      { word: 'ば', reading: 'ば', meaning: 'jika (kondisi ば)', example: 'はやくいけば、まにあいます。', exampleMeaning: 'Kalau berangkat cepat, akan tepat waktu.' },
      { word: 'なら', reading: 'なら', meaning: 'jika (kondisi なら, berdasarkan informasi)', example: 'にほんへいくなら、はるがいいです。', exampleMeaning: 'Kalau pergi ke Jepang, musim semi yang baik.' },
      { word: 'まにあいます', reading: 'まにあいます', meaning: 'tepat waktu / keburu', example: 'はやくいけば、まにあいます。', exampleMeaning: 'Kalau cepat, masih keburu.' },
      { word: 'おすすめ', reading: 'おすすめ', meaning: 'rekomendasi', example: 'おすすめはなんですか。', exampleMeaning: 'Apa rekomendasinya?' },
    ],
    grammar: [
      {
        pattern: 'V-ば (kondisi ば)',
        explanation: 'Kondisi hipotesis. Grup 1: ganti う→えば. Grup 2: ganti る→れば. Tidak beraturan: する→すれば, くる→くれば.',
        examples: JSON.stringify([
          { jp: 'はやくいけば、まにあいます。', id: 'Kalau berangkat cepat, akan tepat waktu.' },
          { jp: 'もっとべんきょうすれば、ごうかくできます。', id: 'Kalau belajar lebih giat, bisa lulus.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'N/Adj + なら',
        explanation: '"なら" digunakan berdasarkan informasi yang sudah diketahui atau dibicarakan. Lebih cocok untuk saran/rekomendasi.',
        examples: JSON.stringify([
          { jp: 'にほんへいくなら、はるがいいですよ。', id: 'Kalau pergi ke Jepang, musim semi yang terbaik.' },
          { jp: 'やすみなら、いっしょにいきましょう。', id: 'Kalau libur, mari kita pergi bersama.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Kondisi ば dan なら',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'ば dan なら adalah dua bentuk kondisional lain dalam bahasa Jepang.',
          sections: [
            { title: 'ば-form', content: 'Hipotesis umum: ikeba (kalau pergi), tabereba (kalau makan), sureba (kalau melakukan).' },
            { title: 'なら', content: 'Berdasarkan konteks/informasi yang sudah ada. よく使う: Nなら, Adjなら.' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Bentuk ば dari "いきます" adalah?',
            options: ['いきば', 'いけば', 'いかば', 'いくば'],
            correctAnswer: 'いけば',
            explanation: 'いく (Grup 1): く → け + ば = いけば.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 20,
    title: 'Kata Kerja Bentuk Pemberian & Penerimaan',
    titleJa: 'プレゼントをもらいました',
    description: 'Belajar kata kerja memberikan dan menerima: あげます、もらいます、くれます.',
    orderIndex: 20,
    vocabulary: [
      { word: 'あげます', reading: 'あげます', meaning: 'memberi (dari sudut pandang pemberi)', example: 'ともだちにプレゼントをあげました。', exampleMeaning: 'Memberi hadiah kepada teman.' },
      { word: 'もらいます', reading: 'もらいます', meaning: 'menerima / mendapat', example: 'ともだちにプレゼントをもらいました。', exampleMeaning: 'Mendapat hadiah dari teman.' },
      { word: 'くれます', reading: 'くれます', meaning: 'memberi (kepada saya/kelompok saya)', example: 'ともだちがプレゼントをくれました。', exampleMeaning: 'Teman memberi saya hadiah.' },
      { word: 'プレゼント', reading: 'ぷれぜんと', meaning: 'hadiah', example: 'たんじょうびにプレゼントをもらいました。', exampleMeaning: 'Di hari ulang tahun mendapat hadiah.' },
      { word: 'たんじょうび', reading: 'たんじょうび', meaning: 'hari ulang tahun', example: 'きょうはたんじょうびです。', exampleMeaning: 'Hari ini adalah ulang tahun.' },
      { word: 'おいわい', reading: 'おいわい', meaning: 'perayaan / ucapan selamat', example: 'おいわいにはなをあげました。', exampleMeaning: 'Memberi bunga sebagai perayaan.' },
    ],
    grammar: [
      {
        pattern: 'あげます vs もらいます vs くれます',
        explanation: 'Tiga perspektif pemberian: あげます (saya memberi ke orang lain), もらいます (saya menerima dari orang lain), くれます (orang lain memberi kepada saya/grup saya).',
        examples: JSON.stringify([
          { jp: 'わたしはともだちにほんをあげました。', id: 'Saya memberi buku kepada teman.' },
          { jp: 'わたしはともだちにほんをもらいました。', id: 'Saya mendapat buku dari teman.' },
          { jp: 'ともだちがわたしにほんをくれました。', id: 'Teman memberi saya buku.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'V-てあげます / V-てもらいます / V-てくれます',
        explanation: 'Bentuk て + kata kerja pemberian untuk menyatakan "melakukan sesuatu untuk/dari seseorang".',
        examples: JSON.stringify([
          { jp: 'ともだちにほんをおしえてあげました。', id: 'Mengajari teman bahasa Jepang.' },
          { jp: 'ともだちにほんをおしえてもらいました。', id: 'Diajar bahasa Jepang oleh teman.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Kata Kerja Memberi & Menerima',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari perbedaan antara あげます、もらいます、dan くれます.',
          sections: [
            { title: 'あげます', content: 'Saya/X memberi ke Y (Y bukan dalam kelompok saya).' },
            { title: 'もらいます', content: 'Saya/X menerima dari Y.' },
            { title: 'くれます', content: 'Y memberi kepada saya/anggota kelompok saya.' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Kata kerja mana yang digunakan ketika teman memberi sesuatu kepada SAYA?',
            options: ['あげます', 'もらいます', 'くれます', 'もらいます または くれます'],
            correctAnswer: 'くれます',
            explanation: '"くれます" digunakan ketika orang lain memberi sesuatu kepada saya atau kelompok saya.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 21,
    title: 'Menyampaikan Kutipan & Pemikiran',
    titleJa: 'どこへいくとおもいますか',
    description: 'Belajar menggunakan と untuk mengutip ucapan dan menyampaikan pikiran.',
    orderIndex: 21,
    vocabulary: [
      { word: 'おもいます', reading: 'おもいます', meaning: 'berpikir / merasa', example: 'にほんごはむずかしいとおもいます。', exampleMeaning: 'Saya pikir bahasa Jepang itu sulit.' },
      { word: 'いいます', reading: 'いいます', meaning: 'berkata / mengatakan', example: 'せんせいはここへきてといいました。', exampleMeaning: 'Guru mengatakan agar datang ke sini.' },
      { word: 'と', reading: 'と', meaning: 'partikel kutipan (bahwa / bahwa)', example: 'かれはいいひとだとおもいます。', exampleMeaning: 'Saya pikir dia orang baik.' },
      { word: 'たぶん', reading: 'たぶん', meaning: 'mungkin (sekitar 70%)', example: 'たぶんきます。', exampleMeaning: 'Mungkin akan datang.' },
      { word: 'きっと', reading: 'きっと', meaning: 'pasti (yakin)', example: 'きっとだいじょうぶです。', exampleMeaning: 'Pasti tidak apa-apa.' },
    ],
    grammar: [
      {
        pattern: '～とおもいます (saya pikir ~)',
        explanation: 'Menyampaikan opini atau pikiran: "Saya pikir ~". Gunakan partikel "と" sebagai penanda kutipan sebelum おもいます.',
        examples: JSON.stringify([
          { jp: 'たぶんあしたはあめがふるとおもいます。', id: 'Saya pikir besok mungkin hujan.' },
          { jp: 'かれはやさしいひとだとおもいます。', id: 'Saya pikir dia orang yang baik.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: '～といいました (mengatakan bahwa ~)',
        explanation: 'Mengutip ucapan orang lain. "と" sebagai penanda kutipan + いいました.',
        examples: JSON.stringify([
          { jp: 'せんせいはあしたやすみだといいました。', id: 'Guru mengatakan bahwa besok libur.' },
          { jp: 'かれはこないといいました。', id: 'Dia mengatakan tidak akan datang.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Kutipan & Pikiran',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari cara menyampaikan pikiran dan mengutip ucapan orang lain.',
          sections: [
            { title: 'Opini', content: '～とおもいます: Menyampaikan pendapat sendiri.' },
            { title: 'Kutipan', content: '～といいました: Mengutip ucapan orang lain.' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"Saya pikir besok akan cerah" dalam bahasa Jepang:',
            options: ['あしたははれるといいます。', 'あしたははれるとおもいます。', 'あしたははれるといいました。', 'あしたははれるとおもいました。'],
            correctAnswer: 'あしたははれるとおもいます。',
            explanation: 'Opini diri sendiri: ～とおもいます. おもいます (non-lampau) untuk pikiran saat ini.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 22,
    title: 'Kata Sifat Modifikasi & Klausa Relatif',
    titleJa: 'ゆうべたべたりょうりはなんですか',
    description: 'Belajar menggunakan klausa relatif (relative clause) untuk memodifikasi kata benda.',
    orderIndex: 22,
    vocabulary: [
      { word: 'の', reading: 'の', meaning: 'yang ~ (penanda klausa relatif)', example: 'きのうかったほんです。', exampleMeaning: 'Ini buku yang dibeli kemarin.' },
      { word: 'さいきん', reading: 'さいきん', meaning: 'akhir-akhir ini / baru-baru ini', example: 'さいきんにほんごをべんきょうしています。', exampleMeaning: 'Akhir-akhir ini sedang belajar bahasa Jepang.' },
      { word: 'むかし', reading: 'むかし', meaning: 'dulu / zaman dahulu', example: 'むかし、ここはしずかでした。', exampleMeaning: 'Dulu, di sini tenang.' },
      { word: 'ゆうめいじん', reading: 'ゆうめいじん', meaning: 'orang terkenal / selebriti', example: 'むかしあったゆうめいじんです。', exampleMeaning: 'Ini orang terkenal yang dulu pernah saya temui.' },
    ],
    grammar: [
      {
        pattern: 'Klausa Relatif (memodifikasi kata benda)',
        explanation: 'Dalam bahasa Jepang, klausa yang memodifikasi kata benda diletakkan SEBELUM kata benda tersebut (berbeda dengan bahasa Indonesia).',
        examples: JSON.stringify([
          { jp: 'きのうかったほん', id: 'buku yang dibeli kemarin' },
          { jp: 'にほんごをはなすひと', id: 'orang yang berbicara bahasa Jepang' },
          { jp: 'わたしがすきなりょうり', id: 'masakan yang saya sukai' },
        ]),
        orderIndex: 1,
      },
    ],
    lessons: [
      {
        title: 'Klausa Relatif dalam Bahasa Jepang',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Klausa relatif dalam bahasa Jepang diletakkan sebelum kata benda yang dimodifikasi.',
          sections: [
            { title: 'Struktur', content: '[Klausa Relatif] + Kata Benda. Contoh: [きのうかった] ほん = buku [yang dibeli kemarin].' },
          ],
        }),
        xpReward: 35,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"Orang yang tinggal di Jepang" dalam bahasa Jepang:',
            options: ['にほんにすんでいるひと', 'ひとがにほんにすんでいる', 'にほんひとにすんでいる', 'ひとにほんにすんでいる'],
            correctAnswer: 'にほんにすんでいるひと',
            explanation: 'Klausa relatif diletakkan sebelum kata benda: [にほんにすんでいる] ひと.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 23,
    title: 'Menyatakan Perubahan',
    titleJa: 'にほんごがじょうずになりました',
    description: 'Belajar menyatakan perubahan kondisi menggunakan なります dan します.',
    orderIndex: 23,
    vocabulary: [
      { word: 'になります', reading: 'になります', meaning: 'menjadi (perubahan)', example: 'はるになりました。', exampleMeaning: 'Sudah menjadi musim semi.' },
      { word: 'にします', reading: 'にします', meaning: 'memutuskan / menjadikan', example: 'コーヒーにします。', exampleMeaning: 'Saya pilih kopi.' },
      { word: 'だんだん', reading: 'だんだん', meaning: 'makin lama makin / semakin', example: 'だんだんあたたかくなります。', exampleMeaning: 'Makin lama makin hangat.' },
      { word: 'もっと', reading: 'もっと', meaning: 'lebih (lagi)', example: 'もっとべんきょうします。', exampleMeaning: 'Belajar lebih giat lagi.' },
      { word: 'やっと', reading: 'やっと', meaning: 'akhirnya / baru saja bisa', example: 'やっとわかりました。', exampleMeaning: 'Akhirnya mengerti.' },
    ],
    grammar: [
      {
        pattern: 'AdjくなりますかAdj/NになりますかAdj',
        explanation: 'Menyatakan perubahan: "menjadi ~". i-adj: ganti い→くなる. na-adj/N: tambah になる.',
        examples: JSON.stringify([
          { jp: 'にほんごがじょうずになりました。', id: 'Sudah menjadi pandai bahasa Jepang.' },
          { jp: 'そとがあかるくなりました。', id: 'Di luar sudah menjadi terang.' },
          { jp: 'せんせいになりたいです。', id: 'Ingin menjadi guru.' },
        ]),
        orderIndex: 1,
      },
    ],
    lessons: [
      {
        title: 'Menyatakan Perubahan dengan なります',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'なります digunakan untuk menyatakan perubahan kondisi.',
          sections: [
            { title: 'i-adjective + なる', content: 'Ganti い → くなる: たかい→たかくなる (menjadi mahal).' },
            { title: 'na-adjective/N + になる', content: 'Tambah になる: じょうず→じょうずになる (menjadi pandai).' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: '"Menjadi dingin" dalam bahasa Jepang:',
            options: ['さむいになります', 'さむくなります', 'さむになります', 'さむさになります'],
            correctAnswer: 'さむくなります',
            explanation: 'さむい (i-adjective): ganti い → くなります = さむくなります.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 24,
    title: 'Kata Sambung & Hubungan Kalimat',
    titleJa: 'どうしてにほんごをべんきょうしていますか',
    description: 'Belajar kata sambung untuk menjelaskan alasan dan menghubungkan kalimat dengan から、ので、のに.',
    orderIndex: 24,
    vocabulary: [
      { word: 'から', reading: 'から', meaning: 'karena (alasan - subjektif)', example: 'あめがふっているから、いえにいます。', exampleMeaning: 'Karena hujan, di rumah saja.' },
      { word: 'ので', reading: 'ので', meaning: 'karena (alasan - objektif/sopan)', example: 'かぜをひいたので、やすみます。', exampleMeaning: 'Karena masuk angin, istirahat.' },
      { word: 'のに', reading: 'のに', meaning: 'padahal / meskipun (kontras)', example: 'べんきょうしたのに、しけんにおちました。', exampleMeaning: 'Padahal sudah belajar, tapi gagal ujian.' },
      { word: 'どうして', reading: 'どうして', meaning: 'mengapa / kenapa', example: 'どうしてにほんごをべんきょうしていますか。', exampleMeaning: 'Kenapa belajar bahasa Jepang?' },
      { word: 'なぜ', reading: 'なぜ', meaning: 'mengapa (formal)', example: 'なぜおくれましたか。', exampleMeaning: 'Mengapa terlambat?' },
    ],
    grammar: [
      {
        pattern: '～から / ～ので (karena)',
        explanation: '"から" menyatakan alasan subjektif/personal. "ので" menyatakan alasan objektif dan lebih sopan. Keduanya berarti "karena".',
        examples: JSON.stringify([
          { jp: 'あしたしけんがあるから、きょうべんきょうします。', id: 'Karena besok ada ujian, hari ini belajar.' },
          { jp: 'かぜをひいたので、かいしゃをやすみます。', id: 'Karena masuk angin, tidak masuk kantor.' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: '～のに (kontras/kekecewaan)',
        explanation: '"のに" menyatakan kontras yang mengandung kekecewaan atau keheranan: "padahal ~" atau "meskipun ~".',
        examples: JSON.stringify([
          { jp: 'たくさんべんきょうしたのに、しけんにおちました。', id: 'Padahal sudah banyak belajar, tapi gagal ujian.' },
          { jp: 'やすいのに、だれもかいません。', id: 'Padahal murah, tapi tidak ada yang membeli.' },
        ]),
        orderIndex: 2,
      },
    ],
    lessons: [
      {
        title: 'Kata Sambung Alasan & Kontras',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Pelajari perbedaan から, ので, dan のに.',
          sections: [
            { title: 'から', content: 'Alasan personal/subjektif. Digunakan dalam percakapan kasual.' },
            { title: 'ので', content: 'Alasan objektif. Lebih sopan, digunakan dalam konteks formal.' },
            { title: 'のに', content: 'Kontras mengandung kekecewaan: "padahal ~".' },
          ],
        }),
        xpReward: 30,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Kata sambung mana yang lebih sopan untuk menyatakan alasan?',
            options: ['から', 'ので', 'のに', 'が'],
            correctAnswer: 'ので',
            explanation: '"ので" lebih sopan dan objektif daripada "から" yang lebih personal.',
            orderIndex: 1,
          },
        ],
      },
    ],
  },

  {
    number: 25,
    title: 'Menghormati & Bahasa Sopan',
    titleJa: 'けいごをつかいましょう',
    description: 'Pengantar bahasa sopan (keigo): sonkeigo (menghormati), kenjoogo (merendah), dan teineigo (sopan).',
    orderIndex: 25,
    vocabulary: [
      { word: 'けいご', reading: 'けいご', meaning: 'bahasa sopan/hormat', example: 'けいごをつかいましょう。', exampleMeaning: 'Mari gunakan bahasa sopan.' },
      { word: 'いらっしゃいます', reading: 'いらっしゃいます', meaning: 'ada / pergi / datang (hormat)', example: 'しゃちょうはいますか。いらっしゃいますか。', exampleMeaning: 'Apakah direktur ada?' },
      { word: 'おっしゃいます', reading: 'おっしゃいます', meaning: 'berkata (hormat)', example: 'せんせいがおっしゃいました。', exampleMeaning: 'Guru berkata (sopan).' },
      { word: 'まいります', reading: 'まいります', meaning: 'pergi / datang (merendah)', example: 'わたしがまいります。', exampleMeaning: 'Saya yang akan pergi/datang.' },
      { word: 'もうします', reading: 'もうします', meaning: 'berkata (merendah)', example: 'わたしはたなかともうします。', exampleMeaning: 'Nama saya Tanaka (sopan).' },
      { word: 'いただきます', reading: 'いただきます', meaning: 'menerima / makan (merendah)', example: 'おさきにいただきます。', exampleMeaning: 'Saya makan duluan (sopan).' },
      { word: 'ございます', reading: 'ございます', meaning: 'ada (hormat, mengganti あります)', example: 'こちらにございます。', exampleMeaning: 'Ada di sini (sangat sopan).' },
      { word: 'ていねい', reading: 'ていねい', meaning: 'sopan / teliti', example: 'ていねいにはなします。', exampleMeaning: 'Berbicara dengan sopan.' },
    ],
    grammar: [
      {
        pattern: 'Sonkeigo (尊敬語) - Menghormati orang lain',
        explanation: 'Digunakan untuk menghormati tindakan orang lain (atasan, pelanggan). Kata kerja khusus: いく/くる/いる→いらっしゃる, たべる/のむ→めしあがる, いう→おっしゃる, する→なさる.',
        examples: JSON.stringify([
          { jp: 'せんせいはどちらへいらっしゃいますか。', id: 'Ke mana guru akan pergi?' },
          { jp: 'しゃちょうはなんとおっしゃいましたか。', id: 'Apa yang direktur katakan?' },
        ]),
        orderIndex: 1,
      },
      {
        pattern: 'Kenjoogo (謙譲語) - Merendah diri',
        explanation: 'Digunakan untuk merendah saat berbicara tentang diri sendiri kepada orang yang dihormati. Kata kerja khusus: いく/くる→まいる, いう→もうす, たべる/のむ→いただく, する→いたす.',
        examples: JSON.stringify([
          { jp: 'わたしはたなかともうします。', id: 'Nama saya Tanaka (sopan).' },
          { jp: 'わたしがまいります。', id: 'Saya yang akan pergi.' },
        ]),
        orderIndex: 2,
      },
      {
        pattern: 'お/ご + N (prefix kehormatan)',
        explanation: 'Tambahkan お (untuk kata asli Jepang) atau ご (untuk kata serapan Cina) sebelum kata benda untuk menambah kesan hormat.',
        examples: JSON.stringify([
          { jp: 'おなまえは？', id: 'Siapa nama Anda? (sopan)' },
          { jp: 'ごかぞく', id: 'keluarga Anda (sopan)' },
          { jp: 'おてあらい', id: 'kamar mandi (sopan)' },
        ]),
        orderIndex: 3,
      },
    ],
    lessons: [
      {
        title: 'Pengantar Bahasa Sopan (敬語)',
        type: LessonType.GRAMMAR,
        orderIndex: 1,
        content: JSON.stringify({
          introduction: 'Keigo adalah sistem bahasa sopan dalam bahasa Jepang yang sangat penting dalam konteks formal dan profesional.',
          sections: [
            { title: '3 Jenis Keigo', content: '1. Sonkeigo (尊敬語): menghormati tindakan orang lain. 2. Kenjoogo (謙譲語): merendah diri. 3. Teineigo (丁寧語): bahasa sopan umum (bentuk です/ます).' },
            { title: 'Kata Kerja Penting', content: 'いる/いく/くる → いらっしゃる (hormat) / まいる (merendah). たべる/のむ → めしあがる (hormat) / いただく (merendah).' },
          ],
        }),
        xpReward: 40,
        exercises: [
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Kata kerja hormat (sonkeigo) untuk "います" (ada) adalah?',
            options: ['まいります', 'おります', 'いらっしゃいます', 'ございます'],
            correctAnswer: 'いらっしゃいます',
            explanation: '"いらっしゃいます" adalah sonkeigo untuk います/いきます/きます.',
            orderIndex: 1,
          },
          {
            type: ExerciseType.MULTIPLE_CHOICE,
            question: 'Jenis keigo mana yang digunakan untuk MERENDAH diri sendiri?',
            options: ['Sonkeigo (尊敬語)', 'Kenjoogo (謙譲語)', 'Teineigo (丁寧語)', 'Semua benar'],
            correctAnswer: 'Kenjoogo (謙譲語)',
            explanation: '"Kenjoogo" (謙譲語) digunakan untuk merendah saat berbicara tentang diri sendiri atau kelompok sendiri.',
            orderIndex: 2,
          },
        ],
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SEED FUNCTION
// ─────────────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🌱 Starting seed...\n');

  // ── Admin User ──
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@nihongo.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@nihongo.com',
      password: hashedPassword,
      name: process.env.ADMIN_NAME || 'Administrator',
      role: 'ADMIN',
    },
  });
  console.log(`✅ Admin user created: ${admin.email}`);

  // ── Demo User ──
  const demoPassword = await bcrypt.hash('Demo@123456', 12);
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@nihongo.com' },
    update: {},
    create: {
      email: 'demo@nihongo.com',
      password: demoPassword,
      name: 'Demo User',
      role: 'USER',
    },
  });
  console.log(`✅ Demo user created: ${demoUser.email}`);

  // ── Chapters, Vocabulary, Grammar, Lessons & Exercises ──
  for (const chapterData of chapters) {
    console.log(`\n📖 Seeding Chapter ${chapterData.number}: ${chapterData.titleJa}`);

    // Upsert chapter
    const chapter = await prisma.chapter.upsert({
      where: { number: chapterData.number },
      update: {
        title: chapterData.title,
        titleJa: chapterData.titleJa,
        description: chapterData.description,
        orderIndex: chapterData.orderIndex,
        isPublished: true,
      },
      create: {
        number: chapterData.number,
        title: chapterData.title,
        titleJa: chapterData.titleJa,
        description: chapterData.description,
        orderIndex: chapterData.orderIndex,
        isPublished: true,
      },
    });

    // Delete existing related data for clean reseed
    await prisma.exercise.deleteMany({
      where: { lesson: { chapterId: chapter.id } },
    });
    await prisma.lessonHistory.deleteMany({
      where: { lesson: { chapterId: chapter.id } },
    });
    await prisma.lesson.deleteMany({ where: { chapterId: chapter.id } });
    await prisma.vocabulary.deleteMany({ where: { chapterId: chapter.id } });
    await prisma.grammarPoint.deleteMany({ where: { chapterId: chapter.id } });

    // Vocabulary
    for (const vocab of chapterData.vocabulary) {
      await prisma.vocabulary.create({
        data: {
          chapterId: chapter.id,
          word: vocab.word,
          reading: vocab.reading,
          meaning: vocab.meaning,
          example: vocab.example,
          exampleMeaning: vocab.exampleMeaning,
        },
      });
    }
    console.log(`   📝 ${chapterData.vocabulary.length} vocabulary words seeded`);

    // Grammar
    for (const grammar of chapterData.grammar) {
      await prisma.grammarPoint.create({
        data: {
          chapterId: chapter.id,
          pattern: grammar.pattern,
          explanation: grammar.explanation,
          examples: grammar.examples,
          orderIndex: grammar.orderIndex,
        },
      });
    }
    console.log(`   📐 ${chapterData.grammar.length} grammar points seeded`);

    // Lessons & Exercises
    for (const lessonData of chapterData.lessons) {
      const lesson = await prisma.lesson.create({
        data: {
          chapterId: chapter.id,
          title: lessonData.title,
          type: lessonData.type,
          orderIndex: lessonData.orderIndex,
          content: typeof lessonData.content === 'string' ? lessonData.content : JSON.stringify(lessonData.content),
          xpReward: lessonData.xpReward,
          isPublished: true,
        },
      });

      for (const ex of lessonData.exercises) {
        await prisma.exercise.create({
          data: {
            lessonId: lesson.id,
            type: ex.type,
            question: ex.question,
            questionJa: ex.questionJa,
            options: JSON.stringify(ex.options),
            correctAnswer: ex.correctAnswer,
            explanation: ex.explanation,
            orderIndex: ex.orderIndex,
          },
        });
      }
    }
    const totalExercises = chapterData.lessons.reduce((s, l) => s + l.exercises.length, 0);
    console.log(`   🎯 ${chapterData.lessons.length} lessons & ${totalExercises} exercises seeded`);
  }

  console.log('\n🎉 Seed completed successfully!');
  console.log('─────────────────────────────────');
  console.log(`📊 Total chapters seeded: ${chapters.length}`);
  console.log(`👤 Admin: admin@nihongo.com / Admin@123456`);
  console.log(`👤 Demo:  demo@nihongo.com  / Demo@123456`);
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
