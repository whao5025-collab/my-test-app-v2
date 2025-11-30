import React, { useState } from 'react';
import GateScreen from './components/GateScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { AppScreen } from './types';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.GATE);
  const [score, setScore] = useState(0);

  const handleUnlock = () => {
    setCurrentScreen(AppScreen.QUIZ);
  };

  const handleQuizFinish = (finalScore: number) => {
    setScore(finalScore);
    setCurrentScreen(AppScreen.RESULT);
  };

  const handleRetake = () => {
    setScore(0);
    setCurrentScreen(AppScreen.GATE);
  };

  return (
    <div className="font-sans antialiased text-gray-900">
      {currentScreen === AppScreen.GATE && (
        <GateScreen onUnlock={handleUnlock} />
      )}
      
      {currentScreen === AppScreen.QUIZ && (
        <QuizScreen onFinish={handleQuizFinish} />
      )}
      
      {currentScreen === AppScreen.RESULT && (
        <ResultScreen score={score} onRetake={handleRetake} />
      )}
    </div>
  );
};

export default App;
