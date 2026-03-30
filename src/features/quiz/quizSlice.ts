import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type Question } from './quizData';

interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  isFinished: boolean;
  userAnswers: Record<number, string>; // Maps question index to selected answer
}
const initialState: QuizState = {
  questions: [],
  currentIndex: 0,
  score: 0,
  isFinished: false,
  userAnswers: {},
};
const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setQuizData: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload;
    },
    answerQuestion: (state, action: PayloadAction<string>) => {
      const currentQ = state.questions[state.currentIndex];
      const selectedAnswer = action.payload;
      
      // Save the user's answer
      state.userAnswers[state.currentIndex] = selectedAnswer;

      // Increment score if correct
      if (currentQ.correctAnswer === selectedAnswer) {
        state.score += 1;
      }
    },
    nextQuestion: (state) => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
      } else {
        state.isFinished = true;
      }
    },
    resetQuiz: (state) => {
      state.currentIndex = 0;
      state.score = 0;
      state.isFinished = false;
      state.userAnswers = {};
    },
  },
});

export const { setQuizData, answerQuestion, nextQuestion, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;