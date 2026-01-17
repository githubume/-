
import React from 'react';
import { AnalysisMode } from '../types';

interface Props {
  text: string;
  setText: (t: string) => void;
  mode: AnalysisMode;
  setMode: (m: AnalysisMode) => void;
  onNext: () => void;
}

export const InputSection: React.FC<Props> = ({ text, setText, mode, setMode, onNext }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-fadeIn border border-gray-100">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">Step 1: 录入核心信息</h2>
          <p className="text-gray-400 mt-1 text-sm font-medium">合规第一站，预筛潜在法律风险点</p>
        </div>
        
        <div className="inline-flex p-1 bg-gray-100 rounded-xl">
          <button
            onClick={() => setMode('CONTRACT')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${
              mode === 'CONTRACT' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            合同风险预筛
          </button>
          <button
            onClick={() => setMode('CONSULT')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${
              mode === 'CONSULT' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            案情法律辅导
          </button>
        </div>
      </div>

      <div className="relative group">
        <textarea
          className="w-full h-80 p-6 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none transition-all resize-none text-gray-700 font-medium leading-relaxed"
          placeholder={mode === 'CONTRACT' 
            ? "在此处粘贴需要预筛的合同文本内容..." 
            : "请详细描述您的案情或法律困惑，例如：公司最近收到了对方发来的解约函，内容提到我方违约，但事实情况是..."}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="absolute top-4 right-4 opacity-30 group-hover:opacity-100 transition-opacity">
          {mode === 'CONTRACT' ? (
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
          ) : (
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          )}
        </div>
        <div className="absolute bottom-4 left-6 text-[10px] text-gray-400 font-mono tracking-widest">
          SYSTEM_READY_FOR_LOGGING
        </div>
        <div className="absolute bottom-4 right-6 text-xs text-gray-400 font-bold bg-white px-2 py-1 rounded border border-gray-100">
          已计入 {text.length} 字符
        </div>
      </div>

      <div className="mt-8 flex items-center justify-end">
        <button
          onClick={onNext}
          disabled={!text.trim()}
          className={`px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all ${
            text.trim() ? 'bg-blue-700 hover:bg-blue-800 text-white shadow-xl shadow-blue-100 transform hover:-translate-y-1' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          确认并补充背景 →
        </button>
      </div>
    </div>
  );
};
