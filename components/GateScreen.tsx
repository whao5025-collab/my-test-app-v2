import React, { useState } from 'react';
import { VERIFICATION_CODES } from '../constants';

interface GateScreenProps {
  onUnlock: () => void;
}

const GateScreen: React.FC<GateScreenProps> = ({ onUnlock }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) {
      setError('请输入验证码');
      return;
    }
    
    // Case insensitive check
    const normalizedCode = code.trim().toUpperCase();
    if (VERIFICATION_CODES.includes(normalizedCode)) {
      onUnlock();
    } else {
      setError('验证码错误，请去店铺获取');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Decorative Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="w-full max-w-sm bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 z-10 border border-white/50">
        <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-2">
          测测你的<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            隐藏社交人格
          </span>
        </h1>
        <p className="text-gray-500 text-center text-sm mb-8">
          全网 10w+ 人都在测的精准分析
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError('');
              }}
              placeholder="输入验证码开始 (如: A8888)"
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-purple-400 focus:bg-white focus:outline-none transition-all text-center text-lg font-bold tracking-widest text-gray-700 placeholder:font-normal placeholder:tracking-normal placeholder:text-gray-400"
            />
            {error && (
              <p className="absolute -bottom-6 left-0 w-full text-center text-red-500 text-xs font-medium animate-pulse">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-4 mt-4 bg-gray-900 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-black active:scale-[0.98] transition-all transform flex items-center justify-center gap-2 group"
          >
            开始测试
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
             type="button"
             className="text-xs text-gray-400 underline hover:text-gray-600"
             onClick={() => alert('请关注店铺首页置顶笔记获取验证码')}
          >
            没有验证码？点击查看获取方式
          </button>
        </div>
      </div>
    </div>
  );
};

export default GateScreen;
