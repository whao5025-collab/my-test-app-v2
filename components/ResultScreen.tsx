import React from 'react';
import { RESULTS } from '../constants';
import { ResultType } from '../types';

interface ResultScreenProps {
  score: number;
  onRetake: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, onRetake }) => {
  // Simple logic to determine result based on score range
  // Max score for 3 questions (max 4 points each) = 12
  // Min score = 3
  let result: ResultType;
  if (score <= 6) {
    result = RESULTS[0]; // Type A
  } else if (score <= 9) {
    result = RESULTS[1]; // Type B
  } else {
    result = RESULTS[2]; // Type C
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 flex flex-col items-center">
      
      {/* The Result Card (Designed to be screenshotted) */}
      <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden relative transform transition-all hover:scale-[1.01]">
        {/* Card Header / Gradient */}
        <div className={`h-40 bg-gradient-to-br ${result.colorFrom} ${result.colorTo} relative flex items-center justify-center p-6`}>
           <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
           <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md z-10">
             {result.title}
           </h2>
           <div className="absolute bottom-[-20px] bg-white text-gray-900 px-6 py-2 rounded-full font-bold text-sm shadow-lg tracking-widest uppercase">
             TYPE {result.type}
           </div>
        </div>

        {/* Card Content */}
        <div className="pt-10 pb-8 px-8 flex flex-col items-center text-center">
           
           {/* Tags */}
           <div className="flex flex-wrap justify-center gap-2 mb-6">
             {result.tags.map((tag, i) => (
               <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
                 {tag}
               </span>
             ))}
           </div>

           {/* Description */}
           <p className="text-gray-600 leading-relaxed mb-8 font-medium">
             {result.description}
           </p>

           {/* Visual Divider */}
           <div className="w-16 h-1 bg-gray-200 rounded-full mb-8"></div>

           {/* QR Code Placeholder (For saving) */}
           <div className="flex items-center justify-center gap-3 w-full bg-gray-50 p-3 rounded-xl border border-dashed border-gray-300">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-400">
                QR Code
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-gray-800">长按保存图片</p>
                <p className="text-[10px] text-gray-500">扫码解锁你的隐藏人格</p>
              </div>
           </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm mt-8 space-y-3">
         <button 
           className="w-full py-4 rounded-full bg-gray-900 text-white font-bold text-lg shadow-lg active:scale-95 transition-transform"
           onClick={() => alert("请长按上方卡片保存到相册，然后分享到小红书！")}
         >
           保存结果卡片
         </button>
         
         <button 
           onClick={onRetake}
           className="w-full py-4 rounded-full bg-white text-gray-900 font-bold text-lg shadow-sm border border-gray-200 hover:bg-gray-50 active:scale-95 transition-transform"
         >
           再测一次
         </button>
      </div>

    </div>
  );
};

export default ResultScreen;
