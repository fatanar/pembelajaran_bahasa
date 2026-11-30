'use client';

import React, { useState, useEffect } from 'react';
import { materialsApi, soalFilesApi } from '../../../lib/api';
import { AdminSoalFile, StudyCategory } from '../../../types';
import Button from '../../../components/ui/Button';
import Progress from '../../../components/ui/Progress';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Languages,
  FileCode2,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Trophy,
  RotateCcw,
  Volume2,
  BookOpenText,
  Puzzle,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface NormalizedQuestion {
  id?: number;
  type: string;
  question: string;
  passage?: string | null;
  passageTranslation?: string | null;
  sentenceTemplate?: string | null;
  tiles?: string[];
  options?: string[];
  correctAnswer: string;
  reading?: string | null;
  explanation: string;
}

function parseJsonArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function normalizeQuestions(rawList: any[]): NormalizedQuestion[] {
  return (rawList || []).map((q) => ({
    id: q.id,
    type: q.type || q.soalType || 'TERJEMAHAN',
    question: q.question || '',
    passage: q.passage ?? null,
    passageTranslation: q.passageTranslation ?? null,
    sentenceTemplate: q.sentenceTemplate ?? null,
    tiles: parseJsonArray(q.tiles),
    options: parseJsonArray(q.options),
    correctAnswer: q.correctAnswer || '',
    reading: q.reading ?? null,
    explanation: q.explanation || '',
  }));
}

export default function SoalPage() {
  const [activeTab, setActiveTab] = useState<'KOTOBA' | 'BUNPO'>('BUNPO');
  const [soalFiles, setSoalFiles] = useState<AdminSoalFile[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<number | null>(null);
  const [selectedBabFilter, setSelectedBabFilter] = useState<number | 'ALL'>('ALL');
  const [materialCategories, setMaterialCategories] = useState<StudyCategory[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(true);
  const [isStartingQuiz, setIsStartingQuiz] = useState(false);

  // Active Quiz State
  const [questions, setQuestions] = useState<NormalizedQuestion[]>([]);
  const [soalSourceLabel, setSoalSourceLabel] = useState<string>('Paket Soal Bab');
  const [activeTitle, setActiveTitle] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  // Per-question interaction state
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [arrangedTiles, setArrangedTiles] = useState<Array<{ idx: number; text: string }>>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);

  const loadData = async (tab: 'KOTOBA' | 'BUNPO') => {
    try {
      setIsLoadingFiles(true);
      const [resFiles, resCats] = await Promise.all([
        soalFilesApi.getAll({ type: tab }),
        materialsApi.getCategories(tab),
      ]);
      const files: AdminSoalFile[] = resFiles.data.data || [];
      setSoalFiles(files);
      setMaterialCategories(resCats.data.data || []);
      setSelectedBabFilter('ALL');
      setSelectedFileId(files[0]?.id ?? null);
    } catch {
      toast.error('Gagal memuat daftar soal.');
    } finally {
      setIsLoadingFiles(false);
    }
  };

  useEffect(() => {
    loadData(activeTab);
  }, [activeTab]);

  const uniqueBabNumbers = Array.from(new Set(soalFiles.map((f) => f.babNumber))).sort(
    (a, b) => a - b
  );

  const visibleFiles =
    selectedBabFilter === 'ALL'
      ? soalFiles
      : soalFiles.filter((f) => f.babNumber === selectedBabFilter);

  const speakJapanese = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const resetQuestionState = () => {
    setSelectedOption('');
    setArrangedTiles([]);
    setIsChecked(false);
    setIsCurrentCorrect(false);
  };

  const handleStartSelectedFile = async () => {
    if (!selectedFileId) {
      toast.error('Pilih File Soal Bab terlebih dahulu!');
      return;
    }

    try {
      setIsStartingQuiz(true);
      const res = await soalFilesApi.getOne(selectedFileId);
      const fileData: AdminSoalFile = res.data.data;

      if (fileData.questions && fileData.questions.length > 0) {
        const normalized = normalizeQuestions(fileData.questions);
        setQuestions(normalized);
        setSoalSourceLabel(`Bab ${fileData.babNumber} (${normalized.length} Soal)`);
        setActiveTitle(`Bab ${fileData.babNumber} — ${fileData.title}`);
        setCurrentIdx(0);
        setScore(0);
        setIsFinished(false);
        setIsStarted(true);
        resetQuestionState();
        return;
      }

      // Generate otomatis sejumlah (N materi × 3 jenis soal) tanpa pembatasan count statis
      if (fileData.sourceCatId) {
        const genRes = await materialsApi.generateSoal({
          mode: activeTab,
          categoryId: fileData.sourceCatId,
        });
        const generated = genRes.data.data;
        if (generated?.questions?.length > 0) {
          const normalized = normalizeQuestions(generated.questions);
          setQuestions(normalized);
          setSoalSourceLabel(
            activeTab === 'KOTOBA'
              ? `${generated.totalMaterials} Materi (${normalized.length} Soal)`
              : `${generated.totalMaterials} Materi × 3 (${normalized.length} Soal)`
          );
          setActiveTitle(`Bab ${fileData.babNumber} — ${fileData.title}`);
          setCurrentIdx(0);
          setScore(0);
          setIsFinished(false);
          setIsStarted(true);
          resetQuestionState();
          return;
        }
      }

      toast.error('File soal ini belum memiliki soal. Admin perlu mengisi materi terlebih dahulu.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal memuat soal.');
    } finally {
      setIsStartingQuiz(false);
    }
  };

  const handleQuickAiFromMaterial = async (categoryId: number, categoryName: string) => {
    try {
      setIsStartingQuiz(true);
      const res = await materialsApi.generateSoal({
        mode: activeTab,
        categoryId,
      });
      const payload = res.data.data;
      if (!payload?.questions?.length) {
        toast.error('Materi pada kategori ini masih kosong.');
        return;
      }
      const normalized = normalizeQuestions(payload.questions);
      setQuestions(normalized);
      setSoalSourceLabel(
        activeTab === 'KOTOBA'
          ? `${payload.totalMaterials} Materi (${normalized.length} Soal)`
          : `${payload.totalMaterials} Materi × 3 (${normalized.length} Soal)`
      );
      setActiveTitle(`${categoryName}`);
      setCurrentIdx(0);
      setScore(0);
      setIsFinished(false);
      setIsStarted(true);
      resetQuestionState();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal membuat soal.');
    } finally {
      setIsStartingQuiz(false);
    }
  };

  const currentQuestion = questions[currentIdx] || null;

  const handlePickTile = (idx: number, text: string) => {
    if (isChecked) return;
    if (arrangedTiles.some((t) => t.idx === idx)) return;
    setArrangedTiles([...arrangedTiles, { idx, text }]);
  };

  const handleRemoveTile = (idx: number) => {
    if (isChecked) return;
    setArrangedTiles(arrangedTiles.filter((t) => t.idx !== idx));
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || isChecked) return;

    let correct = false;
    if (currentQuestion.type === 'MERANGKAI_KALIMAT') {
      const userSentence = arrangedTiles
        .map((t) => t.text)
        .join('')
        .replace(/[\s 。．.！!？?]/g, '');
      const expected = currentQuestion.correctAnswer.replace(/[\s 。．.！!？?]/g, '');
      correct = userSentence === expected;
    } else {
      correct =
        selectedOption.trim().toLowerCase() ===
        currentQuestion.correctAnswer.trim().toLowerCase();
    }

    setIsChecked(true);
    setIsCurrentCorrect(correct);
    if (correct) {
      setScore((prev) => prev + 1);
      toast.success('Jawaban Benar! 正解！🌸');
    } else {
      toast.error('Kurang Tepat! Cek penjelasannya di bawah.');
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      resetQuestionState();
    } else {
      setIsFinished(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  // ==================== STEP 1: PILIH JENIS & BAB ====================
  if (!isStarted) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-16">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2.5">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <span>Latihan Soal Kotoba & Bunpo</span>
          </h1>
          <p className="text-sm font-semibold text-gray-500 mt-1">
            Setiap 1 materi menghasilkan <strong>3 jenis soal</strong> (total soal otomatis menyesuaikan jumlah materi pada bab).
          </p>
        </div>

        {/* 1. Pilih Jenis Soal: Kotoba vs Bunpo */}
        <div className="grid grid-cols-2 gap-3 p-2 bg-white rounded-3xl border-2 border-gray-200 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab('KOTOBA')}
            className={`p-4 rounded-2xl flex items-center justify-center gap-3 font-black text-sm transition-all ${
              activeTab === 'KOTOBA'
                ? 'bg-[#58cc02] text-white shadow-duo-green'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Languages className="w-5 h-5" />
            <span>Soal Kotoba</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('BUNPO')}
            className={`p-4 rounded-2xl flex items-center justify-center gap-3 font-black text-sm transition-all ${
              activeTab === 'BUNPO'
                ? 'bg-[#1cb0f6] text-white shadow-duo-blue'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FileCode2 className="w-5 h-5" />
            <span>Soal Bunpo</span>
          </button>
        </div>

        {/* 2. Pilih Bab Berapa (Dari File Pembuatan Soal Admin) */}
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-600" />
              <span>Pilih Bab Soal {activeTab === 'KOTOBA' ? 'Kotoba' : 'Bunpo'}</span>
            </h2>

            {uniqueBabNumbers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBabFilter('ALL');
                    setSelectedFileId(soalFiles[0]?.id ?? null);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-black transition ${
                    selectedBabFilter === 'ALL'
                      ? 'bg-slate-900 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Semua Bab
                </button>
                {uniqueBabNumbers.map((bab) => (
                  <button
                    key={bab}
                    type="button"
                    onClick={() => {
                      setSelectedBabFilter(bab);
                      const firstMatch = soalFiles.find((f) => f.babNumber === bab);
                      setSelectedFileId(firstMatch?.id ?? null);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-black transition ${
                      selectedBabFilter === bab
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Bab {bab}
                  </button>
                ))}
              </div>
            )}
          </div>

          {isLoadingFiles ? (
            <p className="text-sm text-gray-400 font-semibold py-4">Memuat daftar bab soal...</p>
          ) : visibleFiles.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-dashed border-gray-300 text-center text-sm text-gray-500 font-semibold">
              Belum ada File Soal {activeTab} yang dibuat Admin.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleFiles.map((file) => {
                const isSelected = file.id === selectedFileId;
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => setSelectedFileId(file.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between ${
                      isSelected
                        ? 'border-purple-500 bg-purple-50/70'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                        Bab {file.babNumber}
                      </span>
                      <p className="font-black text-sm text-gray-900 mt-1">{file.title}</p>
                      <p className="text-xs text-gray-500 font-semibold mt-0.5">
                        {file._count?.questions
                          ? `${file._count.questions} soal tersedia`
                          : 'Otomatis N materi × 3 soal'}
                      </p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          <Button
            onClick={handleStartSelectedFile}
            disabled={!selectedFileId || isStartingQuiz}
            className="w-full py-3.5 text-base font-black"
          >
            {isStartingQuiz ? 'Menyiapkan Soal...' : 'Mulai Latihan Soal'}
          </Button>
        </div>

        {/* 3. Generate Langsung dari Kategori Materi (N Materi × 3 Jenis) */}
        {materialCategories.length > 0 && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-black text-gray-900">
              Latihan Langsung dari Daftar Materi (N Materi × 3 Jenis Soal)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {materialCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  disabled={isStartingQuiz}
                  onClick={() => handleQuickAiFromMaterial(cat.id, cat.name)}
                  className="p-3.5 rounded-2xl border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50/40 text-left transition flex items-center justify-between"
                >
                  <div>
                    <p className="font-black text-sm text-gray-900">{cat.name}</p>
                    <p className="text-xs text-gray-500 font-semibold">
                      3 soal per item materi
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-purple-600" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== STEP 2: HASIL AKHIR ====================
  if (isFinished) {
    const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-gray-900">Latihan Selesai!</h2>
          <p className="text-sm font-semibold text-gray-500 mt-1">{activeTitle}</p>
        </div>
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 space-y-2">
          <p className="text-4xl font-black text-purple-600">
            {score} / {questions.length}
          </p>
          <p className="text-sm font-bold text-gray-500">Akurasi Jawaban: {percentage}%</p>
        </div>
        <Button
          onClick={() => {
            setIsStarted(false);
            setIsFinished(false);
            resetQuestionState();
          }}
          className="w-full py-3.5 font-black flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Kembali ke Pilihan Bab</span>
        </Button>
      </div>
    );
  }

  // ==================== STEP 3: PENGERJAAN SOAL ====================
  const progressPercent =
    questions.length > 0 ? Math.round(((currentIdx + 1) / questions.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-16">
      {/* Header Progress */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsStarted(false)}
          className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-black text-gray-500 mb-1">
            <span>{soalSourceLabel}</span>
            <span>
              Soal {currentIdx + 1} dari {questions.length}
            </span>
          </div>
          <Progress value={progressPercent} />
        </div>
      </div>

      {currentQuestion && (
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
          {/* Badge Tipe Soal & Audio (hanya tampil setelah isChecked) */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1.5">
              {currentQuestion.type === 'MERANGKAI_KALIMAT' && <Puzzle className="w-3.5 h-3.5" />}
              {currentQuestion.type === 'SOAL_CERITA' && <BookOpenText className="w-3.5 h-3.5" />}
              {currentQuestion.type === 'MENGISI_PARTIKEL' && <HelpCircle className="w-3.5 h-3.5" />}
              <span>{currentQuestion.type.replace(/_/g, ' ')}</span>
            </span>

            {isChecked && (
              <button
                type="button"
                onClick={() =>
                  speakJapanese(
                    currentQuestion.passage ||
                      currentQuestion.sentenceTemplate?.replace(
                        '[ ___ ]',
                        currentQuestion.correctAnswer
                      ) ||
                      currentQuestion.correctAnswer
                  )
                }
                className="p-2 rounded-xl bg-gray-50 hover:bg-sky-50 text-gray-500 hover:text-sky-600 border border-gray-200 transition"
                title="Dengarkan Audio Jepang"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Bacaan Cerita untuk Soal Cerita */}
          {currentQuestion.passage && (
            <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-700">
                Bacaan Cerita
              </span>
              <p className="text-base font-bold text-gray-900 leading-relaxed">
                {currentQuestion.passage}
              </p>
              {isChecked && currentQuestion.passageTranslation && (
                <p className="text-xs font-semibold text-amber-900/80 pt-1 border-t border-amber-200/70">
                  Terjemahan: {currentQuestion.passageTranslation}
                </p>
              )}
            </div>
          )}

          {/* Pertanyaan & Furigana */}
          <div className="space-y-2">
            <p className="text-lg font-black text-gray-900 whitespace-pre-line leading-relaxed">
              {currentQuestion.question}
            </p>
            {currentQuestion.reading && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                <span>
                  {currentQuestion.question.toLowerCase().includes('cara baca') ||
                  currentQuestion.question.toLowerCase().includes('furigana')
                    ? 'Petunjuk Arti:'
                    : 'Furigana:'}
                </span>
                <span className="font-black">{currentQuestion.reading}</span>
              </div>
            )}
          </div>

          {/* Kalimat Rumpang untuk Soal Partikel */}
          {currentQuestion.sentenceTemplate && (
            <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-center text-xl font-black text-gray-900">
              {isChecked
                ? currentQuestion.sentenceTemplate.replace(
                    '[ ___ ]',
                    `【 ${currentQuestion.correctAnswer} 】`
                  )
                : currentQuestion.sentenceTemplate}
            </div>
          )}

          {/* Mode Merangkai Kalimat vs Pilihan Ganda */}
          {currentQuestion.type === 'MERANGKAI_KALIMAT' ? (
            <div className="space-y-4">
              {/* Area Jawaban Tersusun */}
              <div className="min-h-[64px] p-3 rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50/40 flex flex-wrap gap-2 items-center">
                {arrangedTiles.length === 0 ? (
                  <span className="text-xs font-semibold text-gray-400">
                    Klik potongan kata di bawah untuk menyusun kalimat...
                  </span>
                ) : (
                  arrangedTiles.map((tile) => (
                    <button
                      key={tile.idx}
                      type="button"
                      disabled={isChecked}
                      onClick={() => handleRemoveTile(tile.idx)}
                      className="px-3.5 py-2 rounded-xl bg-purple-600 text-white font-black text-sm shadow-sm"
                    >
                      {tile.text}
                    </button>
                  ))
                )}
              </div>

              {/* Pilihan Potongan Kata */}
              <div className="flex flex-wrap gap-2">
                {(currentQuestion.tiles || []).map((text, idx) => {
                  const used = arrangedTiles.some((t) => t.idx === idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isChecked || used}
                      onClick={() => handlePickTile(idx, text)}
                      className={`px-3.5 py-2 rounded-xl border-2 font-black text-sm transition ${
                        used
                          ? 'border-gray-200 bg-gray-100 text-gray-300 cursor-not-allowed'
                          : 'border-gray-300 bg-white text-gray-800 hover:border-purple-400'
                      }`}
                    >
                      {text}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {(currentQuestion.options || []).map((opt, idx) => {
                const isSelected = selectedOption === opt;
                const isAnswer =
                  opt.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase();

                let style = 'border-gray-200 bg-white text-gray-800 hover:border-gray-300';
                if (isChecked) {
                  if (isAnswer) style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                  else if (isSelected) style = 'border-rose-500 bg-rose-50 text-rose-900';
                } else if (isSelected) {
                  style = 'border-purple-500 bg-purple-50 text-purple-900';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isChecked}
                    onClick={() => setSelectedOption(opt)}
                    className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-sm transition flex items-center justify-between ${style}`}
                  >
                    <span>{opt}</span>
                    {isChecked && isAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                    {isChecked && isSelected && !isAnswer && (
                      <XCircle className="w-5 h-5 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Pembahasan setelah dicek */}
          {isChecked && (
            <div
              className={`p-4 rounded-2xl border-2 space-y-1 ${
                isCurrentCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <p className="font-black text-sm">
                {isCurrentCorrect ? 'Benar!' : `Jawaban Benar: ${currentQuestion.correctAnswer}`}
              </p>
              {currentQuestion.reading && (
                <p className="text-xs font-bold opacity-80">Bacaan: {currentQuestion.reading}</p>
              )}
              <p className="text-xs font-semibold pt-1">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Tombol Cek / Lanjut */}
          <div className="pt-2">
            {!isChecked ? (
              <Button
                onClick={handleCheckAnswer}
                disabled={
                  currentQuestion.type === 'MERANGKAI_KALIMAT'
                    ? arrangedTiles.length === 0
                    : !selectedOption
                }
                className="w-full py-3.5 font-black"
              >
                Periksa Jawaban
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="w-full py-3.5 font-black flex items-center justify-center gap-2"
              >
                <span>{currentIdx + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil'}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}