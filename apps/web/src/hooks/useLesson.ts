'use client';

import { useState, useEffect } from 'react';
import { lessonApi, exerciseApi, progressApi } from '../lib/api';
import { Lesson, Exercise } from '../types';
import toast from 'react-hot-toast';

export function useLesson(lessonId: number) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [correctAnswer, setCorrectAnswer] = useState<string>('');
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [xpGained, setXpGained] = useState(0);

  useEffect(() => {
    if (!lessonId) return;

    const loadLesson = async () => {
      try {
        setIsLoading(true);
        const res = await lessonApi.getById(lessonId);
        const data = res.data.data;
        setLesson(data);
        if (data.exercises && data.exercises.length > 0) {
          setExercises(data.exercises);
        }
      } catch (err) {
        toast.error('Gagal memuat materi pelajaran.');
      } finally {
        setIsLoading(false);
      }
    };

    loadLesson();
  }, [lessonId]);

  const currentExercise = exercises[currentIndex] || null;

  const handleSelectAnswer = (ans: string) => {
    if (!isAnswerChecked) {
      setSelectedAnswer(ans);
    }
  };

  const handleCheckAnswer = async () => {
    if (!currentExercise || !selectedAnswer) return;

    try {
      const res = await exerciseApi.checkAnswer(currentExercise.id, selectedAnswer);
      const { isCorrect: correct, correctAnswer: correctAns, explanation: exp } = res.data.data;

      setIsCorrect(correct);
      setCorrectAnswer(correctAns);
      setExplanation(exp);
      setIsAnswerChecked(true);

      if (correct) {
        setScore((prev) => prev + 10);
      } else {
        setHearts((prev) => Math.max(0, prev - 1));
      }
    } catch {
      // Local fallback check
      const correct = currentExercise.correctAnswer.trim().toLowerCase() === selectedAnswer.trim().toLowerCase();
      setIsCorrect(correct);
      setCorrectAnswer(currentExercise.correctAnswer);
      setExplanation(currentExercise.explanation || null);
      setIsAnswerChecked(true);

      if (correct) {
        setScore((prev) => prev + 10);
      } else {
        setHearts((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const handleNext = async () => {
    if (currentIndex + 1 < exercises.length && hearts > 0) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer('');
      setIsAnswerChecked(false);
      setIsCorrect(null);
      setExplanation(null);
      setCorrectAnswer('');
    } else {
      // Finished all exercises or out of hearts
      setIsFinished(true);
      try {
        const maxScore = exercises.length * 10;
        const res = await progressApi.completeLesson({
          lessonId,
          score,
          maxScore,
        });
        setXpGained(res.data.data?.xpGained || lesson?.xpReward || 10);
      } catch (err) {
        console.error('Failed to save progress', err);
      }
    }
  };

  return {
    lesson,
    exercises,
    currentIndex,
    currentExercise,
    totalExercises: exercises.length,
    selectedAnswer,
    isAnswerChecked,
    isCorrect,
    correctAnswer,
    explanation,
    score,
    hearts,
    isFinished,
    isLoading,
    xpGained,
    handleSelectAnswer,
    handleCheckAnswer,
    handleNext,
  };
}

export default useLesson;
