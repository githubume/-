
import React from 'react';
import { ContractBackground } from '../types';

interface Props {
  background: ContractBackground;
  setBackground: React.Dispatch<React.SetStateAction<ContractBackground>>;
  onBack: () => void;
  onStart: () => void;
  loading: boolean;
}

export const QuestionsSection: React.FC<Props> = ({ background, setBackground, onBack, onStart, loading }) => {
  const handleChange = (field: keyof ContractBackground, value: string) => {
    setBackground(prev => ({ ...prev, [field]: value }));
  };

  const questions = [
    { label: '合同类型', field: 'type', options: ['采购合同', '服务协议', '租赁合同', '劳动合同', '合作协议'] },
    { label: '你是哪一方', field: 'myRole', options: ['甲方', '乙方'] },
    { label: '涉及金额区间', field: 'amountRange', options: ['0-10万', '10-100万', '100-500万', '500万以上'] },
    { label: '签署急迫程度', field: 'urgency', options: ['今天就要', '3天内', '一周内', '不着急'] },
    { label: '对方是否强势', field: 'negotiationPower', options: ['可谈空间大', '一般', '条款基本不能改'] },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Step 2: 补充背景情况</h2>
        <p className="text-gray-500 mt-2">这些信息将极大程度影响风险预判的准确性</p>
      </div>

      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.field}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">{q.label}</label>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleChange(q.field as keyof ContractBackground, opt)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    (background as any)[q.field] === opt
                      ? 'bg-blue-50 border-blue-600 text-blue-700 ring-2 ring-blue-100'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 font-medium transition-colors"
        >
          返回修改合同
        </button>
        <button
          onClick={onStart}
          disabled={loading}
          className={`px-8 py-3 rounded-lg font-bold text-white transition-all flex items-center ${
            loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              正在深度预筛风险...
            </>
          ) : '生成预筛报告'}
        </button>
      </div>
    </div>
  );
};
