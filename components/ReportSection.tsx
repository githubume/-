
import React from 'react';
import { AnalysisReport, RiskLevel } from '../types';
import { LawyerCTA } from './LawyerCTA';

interface Props {
  report: AnalysisReport;
  onReset: () => void;
}

export const ReportSection: React.FC<Props> = ({ report, onReset }) => {
  const getLevelColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return 'text-red-600 bg-red-50 border-red-200';
      case RiskLevel.MEDIUM: return 'text-orange-600 bg-orange-50 border-orange-200';
      case RiskLevel.LOW: return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getLevelLabel = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return '高风险 (建议深度审查)';
      case RiskLevel.MEDIUM: return '中风险 (需关注核心条款)';
      case RiskLevel.LOW: return '低风险 (基础完备)';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-20">
      {/* Overview Card */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className={`p-6 border-b flex items-center justify-between ${getLevelColor(report.overallLevel)}`}>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider opacity-70">总体风险等级</span>
            <h2 className="text-2xl font-black mt-1">{getLevelLabel(report.overallLevel)}</h2>
          </div>
          <button 
            onClick={onReset}
            className="px-4 py-2 bg-white/50 hover:bg-white/80 transition-colors rounded-lg text-sm font-bold border border-current"
          >
            重新评估
          </button>
        </div>
        
        <div className="p-6 grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-3xl font-black text-red-600">{report.redRisks.length}</div>
            <div className="text-xs text-gray-500 font-bold">红区风险</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-3xl font-black text-orange-500">{report.yellowRisks.length}</div>
            <div className="text-xs text-gray-500 font-bold">待谈风险</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-3xl font-black text-gray-400">{report.missingClauses.length}</div>
            <div className="text-xs text-gray-500 font-bold">缺失条款</div>
          </div>
        </div>
      </div>

      {/* Red Risks (Must Fix) */}
      <section>
        <div className="flex items-center mb-4 space-x-2">
          <div className="w-2 h-6 bg-red-600 rounded-full"></div>
          <h3 className="text-xl font-bold text-gray-800">必改红风险 (Top {report.redRisks.length})</h3>
        </div>
        <div className="space-y-4">
          {report.redRisks.map((risk, idx) => (
            <RiskItem key={idx} risk={risk} type="RED" />
          ))}
          {report.redRisks.length === 0 && <p className="text-gray-400 italic">未发现红区致命风险</p>}
        </div>
      </section>

      {/* Yellow Risks (Negotiable) */}
      <section>
        <div className="flex items-center mb-4 space-x-2">
          <div className="w-2 h-6 bg-orange-500 rounded-full"></div>
          <h3 className="text-xl font-bold text-gray-800">可谈黄风险 (Top {report.yellowRisks.length})</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {report.yellowRisks.map((risk, idx) => (
            <RiskItem key={idx} risk={risk} type="YELLOW" />
          ))}
        </div>
      </section>

      {/* Missing Clauses */}
      {report.missingClauses.length > 0 && (
        <section className="bg-gray-100 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            缺失条款提醒
          </h3>
          <div className="flex flex-wrap gap-2">
            {report.missingClauses.map((clause, idx) => (
              <span key={idx} className="px-3 py-1 bg-white text-gray-600 rounded-md border border-gray-200 text-sm shadow-sm">
                {clause}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Lawyer Upgrade Logic */}
      {report.triggerLawyer && (
        <section className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path></svg>
          </div>
          <h3 className="text-2xl font-black text-red-700 mb-4">触发红线升级：建议律师专项审查</h3>
          <p className="text-red-600 mb-6 font-medium">检测到以下可能导致“致命后果”或“重大合规风险”的触发项：</p>
          <ul className="space-y-3 mb-8">
            {report.lawyerTriggers.map((t, idx) => (
              <li key={idx} className="flex items-start text-red-700">
                <span className="mr-2 mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-red-600"></span>
                <span className="text-sm font-bold">{t}</span>
              </li>
            ))}
          </ul>
          <LawyerCTA />
        </section>
      )}

      {!report.triggerLawyer && <LawyerCTA inline />}

      {/* Audit Trail & Traceability */}
      <div className="border-t border-gray-200 pt-8 mt-12 text-gray-400 font-mono text-[10px] leading-relaxed">
        <div className="flex justify-between border-b border-gray-100 pb-2 mb-2">
          <span>REPORT TRACE ID: {report.auditInfo.traceId}</span>
          <span>VERSION: {report.auditInfo.version}</span>
        </div>
        <div>TIMESTAMP: {report.auditInfo.timestamp}</div>
        <div className="mt-2 uppercase">Input Summary Fingerprint: {report.auditInfo.summary.substring(0, 50)}...</div>
        <div className="mt-4 text-gray-300 italic">
          Disclaimer: This pre-screening report is generated by AI based on the provided text and background. It does not constitute legal advice and cannot replace professional legal review. No attorney-client relationship is formed.
        </div>
      </div>
    </div>
  );
};

const RiskItem: React.FC<{ risk: any, type: 'RED' | 'YELLOW' }> = ({ risk, type }) => {
  const [copied, setCopied] = React.useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border p-5 transition-all hover:shadow-md ${type === 'RED' ? 'border-red-100' : 'border-gray-100'}`}>
      <h4 className="font-black text-gray-800 text-lg mb-2 flex items-center">
        {type === 'RED' ? <span className="mr-2 text-red-600">⚠</span> : <span className="mr-2 text-orange-500">◆</span>}
        {risk.title}
      </h4>
      <p className="text-gray-600 text-sm mb-4 bg-gray-50 p-3 rounded-lg leading-relaxed">
        <span className="font-bold text-gray-500 mr-2">风险原因:</span>
        {risk.reason}
      </p>
      
      <div className="space-y-3">
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">修改建议</div>
        {risk.suggestions.map((s: any, idx: number) => (
          <div key={idx} className="group relative">
            <div className="flex items-start justify-between bg-blue-50/50 hover:bg-blue-50 border border-blue-100/50 p-3 rounded-lg transition-colors">
              <div className="flex-grow pr-4">
                <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded mr-2 align-middle">
                  方案 {s.label}
                </span>
                <span className="text-sm text-blue-900 leading-relaxed">{s.text}</span>
              </div>
              <button 
                onClick={() => handleCopy(s.text, idx)}
                className="flex-shrink-0 text-blue-500 hover:text-blue-700 transition-colors p-1"
                title="复制此条款"
              >
                {copied === idx ? (
                  <span className="text-[10px] font-bold text-green-600">已复制!</span>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
