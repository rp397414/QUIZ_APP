import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { answerQuestion, nextQuestion } from '../features/quiz/quizSlice';
import { motion } from 'framer-motion';

const TIME_PER_QUESTION = 15;

export const QuizCard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { questions, currentIndex } = useAppSelector((state) => state.quiz);
  const currentQ = questions[currentIndex];
  
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  useEffect(() => {
    setTimeLeft(TIME_PER_QUESTION);
  }, [currentIndex]);

  useEffect(() => {
    // যদি ইউজার কোনো উত্তর সিলেক্ট করে ফেলে, তাহলে টাইমার বন্ধ হয়ে যাবে
    if (selected) return;

    // সময় ০ হলে নিজে থেকেই পরের প্রশ্নে চলে যাবে
    if (timeLeft <= 0) {
      dispatch(answerQuestion('Time Out')); // ভুল উত্তর হিসেবে সেভ হবে
      dispatch(nextQuestion());
      setSelected(null);
      return;
    }

    // প্রতি ১ সেকেন্ড অন্তর সময় কমবে
    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    // মেমরি লিক এড়ানোর জন্য cleanup function
    return () => clearInterval(timerId);
  }, [timeLeft, selected, dispatch]);

  const handleOptionClick = (option: string) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected) {
      dispatch(answerQuestion(selected));
      dispatch(nextQuestion());
      setSelected(null); // পরের প্রশ্নের জন্য সিলেকশন ক্লিয়ার করা
    }
  };

  if (!currentQ) return <p className="text-white text-xl animate-pulse">Loading questions...</p>;

  return (
    <motion.div 
      key={currentIndex} 
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      className="backdrop-blur-xl bg-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-3xl p-8 max-w-lg w-full border border-white/20 text-white relative overflow-hidden"
    >
      {/* Timer Progress Bar (Background) */}
      <div 
        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-green-400 to-red-500 transition-all duration-1000"
        style={{ width: `${(timeLeft / TIME_PER_QUESTION) * 100}%` }}
      ></div>

      <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-3">
        <h2 className="text-lg font-semibold text-white/80">
          Question {currentIndex + 1} of {questions.length}
        </h2>
        
        {/* Timer Badge */}
        <div className={`flex items-center gap-2 font-bold px-4 py-1.5 rounded-full bg-white/10 border border-white/20 shadow-inner ${
          timeLeft <= 5 ? 'text-red-400 animate-pulse' : 'text-green-300'
        }`}>
          ⏱️ 00:{timeLeft.toString().padStart(2, '0')}
        </div>
      </div>

      <p className="text-2xl mb-8 font-medium leading-relaxed drop-shadow-md">
        {currentQ.question}
      </p>
      
      <div className="space-y-4">
        {currentQ.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 font-medium ${
              selected === option 
                ? 'bg-white text-purple-700 border-white shadow-[0_0_20px_rgba(255,255,255,0.5)] scale-105' 
                : 'bg-white/5 border-white/10 hover:bg-white/20 hover:border-white/30 hover:scale-[1.02]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!selected}
        className="mt-10 w-full bg-gradient-to-r from-pink-500 to-violet-500 text-white py-4 rounded-xl font-bold text-lg hover:from-pink-400 hover:to-violet-400 disabled:from-gray-400/50 disabled:to-gray-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-pink-500/50"
      >
        {currentIndex === questions.length - 1 ? 'Finish Quiz 🎉' : 'Next Question ➡️'}
      </button>
    </motion.div>
  );
};