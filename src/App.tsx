
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { setQuizData } from './features/quiz/quizSlice';
import { sampleQuestions } from './features/quiz/quizData';

import { QuizCard } from './components/QuizCard';
import { Results } from './components/Results';
import { ProgressBar } from './components/ProgressBar';

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isFinished, questions } = useAppSelector((state) => state.quiz);

  useEffect(() => {
    dispatch(setQuizData(sampleQuestions));
  }, [dispatch]);

  return (

    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-800 to-fuchsia-900">
      <div className="max-w-lg w-full">
        {!isFinished && questions.length > 0 && <ProgressBar />}
        {isFinished ? <Results /> : <QuizCard />}
      </div>
    </div>
  );
};

export default App;