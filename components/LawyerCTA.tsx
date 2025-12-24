
import React from 'react';

export const LawyerCTA: React.FC<{ inline?: boolean }> = ({ inline }) => {
  return (
    <div className={`grid md:grid-cols-2 gap-4 ${inline ? 'mt-8' : ''}`}>
      <div className="bg-white border-2 border-blue-600 rounded-xl p-5 shadow-lg shadow-blue-100 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-xl font-black text-blue-800">律师 30 分钟快审</h4>
            <span className="text-blue-600 font-bold">¥199 起</span>
          </div>
          <p className="text-sm text-gray-500 mb-4">针对当前报告风险点，由执业律师通过电话或视频进行精准答疑，给出具体应对策略。</p>
        </div>
        <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all transform hover:-translate-y-1">
          立即预约专家快审
        </button>
      </div>

      <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-xl p-5 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-xl font-black">全量修改+谈判支持</h4>
            <span className="text-blue-400 font-bold">按件计费</span>
          </div>
          <p className="text-sm text-gray-300 mb-4">律师全案接手：条款逐句重写、谈判要点清单输出、甚至代为进行商务谈判沟通。</p>
        </div>
        <button className="w-full py-3 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1">
          咨询大律师定制方案
        </button>
      </div>
    </div>
  );
};
