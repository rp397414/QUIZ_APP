import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { resetQuiz } from '../features/quiz/quizSlice';

export const Results: React.FC = () => {
  const dispatch = useAppDispatch();
  const { score, questions } = useAppSelector((state) => state.quiz);

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 max-w-lg w-full text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
      <div className="text-6xl mb-6">
        {percentage >= 80 ? '🎉' : percentage >= 50 ? '👍' : '📚'}
      </div>
      <p className="text-xl text-gray-600 mb-2">You scored</p>
      <p className="text-4xl font-extrabold text-blue-600 mb-8">
        {score} / {questions.length}
      </p>
      <button
        onClick={() => dispatch(resetQuiz())}
        className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
      >
        Restart Quiz
      </button>
    </div>
  );
};