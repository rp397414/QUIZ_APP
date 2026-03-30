import React from 'react';
import { useAppSelector } from '../app/hooks';

export const ProgressBar: React.FC = () => {
  const { currentIndex, questions } = useAppSelector((state) => state.quiz);
  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
      <div 
        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};