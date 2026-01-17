
import React from 'react';

export const LawyerCTA: React.FC<{ inline?: boolean, onReport?: boolean }> = ({ inline, onReport }) => {
  return (
    <div className={`grid md:grid-cols-2 gap-6 ${inline ? 'mt-12' : ''}`}>
      <div className={`${onReport ? 'bg-white/10 border-white/20' : 'bg-white border-2 border-blue-600'} rounded-2xl p-6 shadow-xl flex flex-col justify-between backdrop-blur-sm`}>
        <div>
          <div className="flex justify-between items-start mb-4">
            <h4 className={`text-xl font-black ${onReport ? 'text-white' : 'text-blue-800'}`}>律师深度辅导</h4>
            <span className={`${onReport ? 'text-white/80' : 'text-blue-600'} font-black text-sm tracking-tighter`}>¥199 起/案</span>
          </div>
          <p className={`text-sm mb-8 ${onReport ? 'text-red-100' : 'text-gray-500 font-medium'}`}>针对当前预筛出的红线风险，由专项律师进行一对一案情复核与防御策略制定。</p>
        </div>
        <button className={`w-full py-4 rounded-xl font-black text-sm tracking-widest transition-all transform hover:-translate-y-1 ${
          onReport ? 'bg-white text-red-600 hover:bg-red-50' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100'
        }`}>
          立即升级专家辅导
        </button>
      </div>

      <div className={`${onReport ? 'bg-black/20 border-white/10' : 'bg-gray-900'} text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between border border-transparent`}>
        <div>
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-xl font-black">全量委派支持</h4>
            <span className="text-blue-400 font-black text-sm tracking-tighter">定制报价</span>
          </div>
          <p className={`text-sm mb-8 ${onReport ? 'text-red-100' : 'text-gray-400 font-medium'}`}>律师团队全案接手：包括证据搜集指导、法律文书起草、代位谈判或出庭代理。</p>
        </div>
        <button className={`w-full py-4 rounded-xl font-black text-sm tracking-widest transition-all transform hover:-translate-y-1 ${
          onReport ? 'bg-red-500 text-white hover:bg-red-600 shadow-xl shadow-red-900/40' : 'bg-white text-gray-900 hover:bg-gray-100 shadow-lg shadow-black/10'
        }`}>
          联系大律师咨询
        </button>
      </div>
    </div>
  );
};
