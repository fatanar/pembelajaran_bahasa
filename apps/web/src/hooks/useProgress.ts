'use client';

import { useState, useEffect } from 'react';
import { progressApi } from '../lib/api';
import { UserProgress, LessonHistory } from '../types';

export function useProgress() {
  const [totalXp, setTotalXp] = useState(0);
  const [completedChapters, setCompletedChapters] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [chaptersProgress, setChaptersProgress] = useState<UserProgress[]>([]);
  const [lessonHistories, setLessonHistories] = useState<LessonHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProgress = async () => {
    try {
      setIsLoading(true);
      const res = await progressApi.getUserProgress();
      const data = res.data.data;
      setTotalXp(data.totalXp || 0);
      setCompletedChapters(data.completedChapters || 0);
      setCompletedLessons(data.completedLessons || 0);
      setChaptersProgress(data.chaptersProgress || []);
      setLessonHistories(data.lessonHistories || []);
    } catch (err) {
      console.error('Failed to load user progress', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  return {
    totalXp,
    completedChapters,
    completedLessons,
    chaptersProgress,
    lessonHistories,
    isLoading,
    refreshProgress: fetchProgress,
  };
}

export default useProgress;
