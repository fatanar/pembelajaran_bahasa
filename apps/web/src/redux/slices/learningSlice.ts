import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LearningState {
  currentChapterId: number | null;
  currentLessonId: number | null;
  xp: number;
  streak: number;
  hearts: number;
  activeExerciseIndex: number;
  score: number;
  isCompleted: boolean;
}

const initialState: LearningState = {
  currentChapterId: null,
  currentLessonId: null,
  xp: 0,
  streak: 1,
  hearts: 5,
  activeExerciseIndex: 0,
  score: 0,
  isCompleted: false,
};

export const learningSlice = createSlice({
  name: 'learning',
  initialState,
  reducers: {
    startLesson: (
      state,
      action: PayloadAction<{ chapterId: number; lessonId: number }>
    ) => {
      state.currentChapterId = action.payload.chapterId;
      state.currentLessonId = action.payload.lessonId;
      state.activeExerciseIndex = 0;
      state.score = 0;
      state.hearts = 5;
      state.isCompleted = false;
    },
    nextExercise: (state) => {
      state.activeExerciseIndex += 1;
    },
    addScore: (state, action: PayloadAction<number>) => {
      state.score += action.payload;
    },
    loseHeart: (state) => {
      if (state.hearts > 0) {
        state.hearts -= 1;
      }
    },
    resetHearts: (state) => {
      state.hearts = 5;
    },
    addXp: (state, action: PayloadAction<number>) => {
      state.xp += action.payload;
    },
    setLessonComplete: (state, action: PayloadAction<boolean>) => {
      state.isCompleted = action.payload;
    },
  },
});

export const {
  startLesson,
  nextExercise,
  addScore,
  loseHeart,
  resetHearts,
  addXp,
  setLessonComplete,
} = learningSlice.actions;

export default learningSlice.reducer;
