
import React from 'react';

interface Props {
  text: string;
  setText: (t: string) => void;
  onNext: () => void;
}

export const InputSection: React.FC<Props> = ({ text, setText, onNext }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-fadeIn">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Step 1: 上传或粘贴合同文本</h2>
        <p className="text-gray-500 mt-2">支持 PDF/Word 文本内容或直接粘贴（粘贴速度最快）</p>
      </div>

      <div className="relative">
        <textarea
          className="w-full h-80 p-5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-gray-700"
          placeholder="在此处粘贴合同正文条款..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="absolute bottom-4 right-4 text-xs text-gray-400">
          已输入 {text.length} 字符
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex space-x-4">
           <label className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors text-sm font-medium">
             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
             上传文件 (模拟)
             <input type="file" className="hidden" />
           </label>
        </div>
        <button
          onClick={onNext}
          disabled={!text.trim()}
          className={`px-8 py-3 rounded-lg font-bold text-white transition-all ${
            text.trim() ? 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200' : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          下一步：背景设定
        </button>
      </div>
    </div>
  );
};
