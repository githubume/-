
import React from 'react';
import { ContractBackground, AnalysisMode } from '../types';

interface Props {
  mode: AnalysisMode;
  background: ContractBackground;
  setBackground: React.Dispatch<React.SetStateAction<ContractBackground>>;
  onBack: () => void;
  onStart: () => void;
  loading: boolean;
}

export const QuestionsSection: React.FC<Props> = ({ mode, background, setBackground, onBack, onStart, loading }) => {
  const handleChange = (field: keyof ContractBackground, value: string) => {
    setBackground(prev => ({ ...prev, [field]: value }));
  };

  const isContract = mode === 'CONTRACT';

  const questions = isContract ? [
    { label: '合同类型', field: 'type', options: ['采购合同', '服务协议', '租赁合同', '劳动合同', '合作协议'] },
    { label: '你的法律身份', field: 'myRole', options: ['甲方', '乙方', '需求方', '供应方'] },
    { label: '涉及金额区间', field: 'amountRange', options: ['0-10万', '10-100万', '100-500万', '500万以上'] },
    { label: '签署急迫程度', field: 'urgency', options: ['极其紧急', '3天内', '本周内', '可稳步推进'] },
    { label: '我方谈判地位', field: 'negotiationPower', options: ['强势', '对等协商', '相对弱势'] },
  ] : [
    { label: '案情/咨询领域', field: 'legalArea', options: ['民商事争议', '劳动纠纷', '知识产权', '刑事风险', '公司合规'] },
    { label: '你的当事人角色', field: 'myRole', options: ['被指控方/被告', '主张权益方/原告', '利害关系第三人'] },
    { label: '争议/标的金额', field: 'amountRange', options: ['无/不涉及', '10万以下', '10-100万', '100万以上'] },
    { label: '当前所处阶段', field: 'urgency', options: ['初期咨询', '已收到函件/通知', '已起诉/仲裁', '执行阶段'] },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 animate-fadeIn border border-gray-100">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-800 tracking-tight">Step 2: 补充决策背景</h2>
        <p className="text-gray-400 mt-1 text-sm font-medium">背景信息的完整度直接决定预筛的针对性</p>
      </div>

      <div className="space-y-8">
        {questions.map((q) => (
          <div key={q.field}>
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-4">{q.label}</label>
            <div className="flex flex-wrap gap-3">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleChange(q.field as keyof ContractBackground, opt)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                    (background as any)[q.field] === opt
                      ? 'bg-blue-700 border-blue-700 text-white shadow-lg shadow-blue-100 scale-105'
                      : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-between border-t border-gray-50 pt-8">
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-gray-600 font-bold text-sm transition-colors flex items-center"
        >
          ← 返回修改描述
        </button>
        <button
          onClick={onStart}
          disabled={loading}
          className={`px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center ${
            loading ? 'bg-gray-100 text-gray-300 cursor-not-allowed' : 'bg-blue-700 hover:bg-blue-800 text-white shadow-xl shadow-blue-100'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              深度计算风险指纹...
            </>
          ) : '开始合规预筛分析'}
        </button>
      </div>
    </div>
  );
};
