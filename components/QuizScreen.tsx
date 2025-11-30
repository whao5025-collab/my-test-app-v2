import React, { useState, useEffect } from 'react';
import { QUESTIONS } from '../constants';
import { Option } from '../types';

interface QuizScreenProps {
  onFinish: (score: number) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleOptionClick = (option: Option) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    const newScore = totalScore + option.score;
    setTotalScore(newScore);

    // Short delay for visual feedback before moving next
    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsTransitioning(false);
      } else {
        onFinish(newScore);
      }
    }, 300);
  };

  // Scroll to top on new question
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Progress Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md px-6 pt-6 pb-2">
        <div className="flex justify-between items-center text-sm font-bold text-gray-400 mb-2">
          <span>Question {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1}</span>
          <span>{QUESTIONS.length < 10 ? `0${QUESTIONS.length}` : QUESTIONS.length}</span>
        </div>
        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 flex flex-col px-6 py-8 max-w-md mx-auto w-full">
        <div 
          className={`flex-1 flex flex-col justify-center transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
        >
          <h2 className="text-2xl font-bold text-gray-900 leading-snug mb-10">
            {currentQuestion.text}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionClick(option)}
                className="w-full p-5 text-left bg-gray-50 hover:bg-purple-50 active:bg-purple-100 border-2 border-transparent hover:border-purple-200 rounded-2xl transition-all duration-200 group relative overflow-hidden"
              >
                 <div className="relative z-10 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-white text-gray-500 font-bold text-sm flex items-center justify-center mr-4 shadow-sm group-hover:bg-purple-500 group-hover:text-white transition-colors">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-gray-700 font-medium group-hover:text-purple-900 text-lg">
                      {option.label}
                    </span>
                 </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizScreen;
