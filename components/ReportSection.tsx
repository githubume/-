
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
      case RiskLevel.HIGH: return '高风险 (必须由律师介入)';
      case RiskLevel.MEDIUM: return '中风险 (建议人工复核)';
      case RiskLevel.LOW: return '低风险 (基础风险可控)';
    }
  };

  const isContract = report.mode === 'CONTRACT';

  return (
    <div className="space-y-8 animate-fadeIn pb-20">
      {/* Overview Card */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className={`p-8 border-b flex items-center justify-between ${getLevelColor(report.overallLevel)}`}>
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 block mb-2">
              {isContract ? 'CONTRACT RISK PROFILE' : 'CASE CONSULTATION PROFILE'}
            </span>
            <h2 className="text-3xl font-black tracking-tight">{getLevelLabel(report.overallLevel)}</h2>
          </div>
          <button 
            onClick={onReset}
            className="px-6 py-3 bg-white hover:bg-gray-50 transition-all rounded-xl text-xs font-black border border-current shadow-sm hover:shadow-md active:scale-95"
          >
            新任务
          </button>
        </div>
        
        <div className="p-8 grid md:grid-cols-3 gap-8 bg-gray-50/50">
          <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="text-3xl font-black text-red-600">{report.redRisks.length}</div>
            <div className="text-[10px] text-gray-400 font-black uppercase mt-1">致命风险点</div>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="text-3xl font-black text-orange-500">{report.yellowRisks.length}</div>
            <div className="text-[10px] text-gray-400 font-black uppercase mt-1">{isContract ? '建议优化项' : '关注预警项'}</div>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="text-3xl font-black text-gray-400">{report.missingClauses.length}</div>
            <div className="text-[10px] text-gray-400 font-black uppercase mt-1">{isContract ? '缺失条款' : '待补证据/行动'}</div>
          </div>
        </div>
      </div>

      {/* Red Risks */}
      <section>
        <div className="flex items-center mb-6 px-2">
          <div className="w-1.5 h-6 bg-red-600 rounded-full mr-3"></div>
          <h3 className="text-xl font-black text-gray-800 tracking-tight">红线/核心风险 (Must Address)</h3>
        </div>
        <div className="space-y-6">
          {report.redRisks.map((risk, idx) => (
            <RiskItem key={idx} risk={risk} type="RED" />
          ))}
          {report.redRisks.length === 0 && <p className="text-gray-400 italic bg-white p-8 rounded-2xl border border-dashed text-center font-medium">未探测到致命红线风险</p>}
        </div>
      </section>

      {/* Yellow Risks */}
      <section>
        <div className="flex items-center mb-6 px-2">
          <div className="w-1.5 h-6 bg-orange-500 rounded-full mr-3"></div>
          <h3 className="text-xl font-black text-gray-800 tracking-tight">{isContract ? '待谈/优化建议' : '案情关注点'} (Optional)</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {report.yellowRisks.map((risk, idx) => (
            <RiskItem key={idx} risk={risk} type="YELLOW" />
          ))}
        </div>
      </section>

      {/* Action Items / Missing Clauses */}
      {report.missingClauses.length > 0 && (
        <section className="bg-blue-50/30 border border-blue-100 rounded-3xl p-8">
          <h3 className="text-sm font-black text-blue-900 mb-6 flex items-center uppercase tracking-widest">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            {isContract ? '系统建议补全的合同条款' : '系统建议采取的证据固化/行动'}
          </h3>
          <div className="flex flex-wrap gap-3">
            {report.missingClauses.map((clause, idx) => (
              <span key={idx} className="px-5 py-2.5 bg-white text-blue-700 rounded-xl border border-blue-100 text-sm font-bold shadow-sm">
                {clause}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Lawyer Upgrade Logic */}
      {report.triggerLawyer && (
        <section className="bg-red-600 rounded-3xl p-8 md:p-12 relative overflow-hidden text-white shadow-2xl shadow-red-200">
          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-4">触发红线升级：需由律师专项介入</h3>
            <p className="text-red-100 mb-8 font-medium text-lg">当前预筛发现可能导致“致命后果”的触发项，系统已自动标记此项需专业审查：</p>
            <ul className="space-y-4 mb-10">
              {report.lawyerTriggers.map((t, idx) => (
                <li key={idx} className="flex items-start bg-red-700/50 p-4 rounded-xl border border-red-500/30">
                  <span className="mr-3 mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  <span className="text-sm font-black">{t}</span>
                </li>
              ))}
            </ul>
            <LawyerCTA onReport />
          </div>
          <div className="absolute -bottom-10 -right-10 opacity-10">
            <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path></svg>
          </div>
        </section>
      )}

      {!report.triggerLawyer && <LawyerCTA inline />}

      {/* Audit Trail */}
      <div className="border-t border-gray-200 pt-10 mt-16 text-[10px] font-black text-gray-400 tracking-widest leading-loose">
        <div className="flex justify-between border-b border-gray-100 pb-4 mb-4">
          <span>TRACE ID: {report.auditInfo.traceId}</span>
          <span>SYSTEM_VERSION: {report.auditInfo.version}</span>
        </div>
        <div className="uppercase">Generated at: {report.auditInfo.timestamp}</div>
        <div className="mt-2 uppercase break-all">Digest: {report.auditInfo.summary}</div>
        <div className="mt-8 text-gray-300 italic normal-case text-center">
          本报告基于 AI 系统对录入文本及背景的自动化预筛，不构成任何形式的法律意见、保证或律师见证。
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
    <div className={`bg-white rounded-2xl shadow-sm border-2 p-6 transition-all hover:shadow-xl hover:-translate-y-1 ${type === 'RED' ? 'border-red-50' : 'border-gray-50'}`}>
      <div className="flex items-start justify-between mb-4">
        <h4 className="font-black text-gray-900 text-lg flex items-center">
          <span className={`w-2 h-2 rounded-full mr-3 ${type === 'RED' ? 'bg-red-600' : 'bg-orange-500'}`}></span>
          {risk.title}
        </h4>
      </div>
      <p className="text-gray-600 text-sm mb-6 bg-gray-50 p-4 rounded-xl leading-relaxed font-medium">
        <span className="text-gray-400 mr-2 font-black text-[10px] uppercase">Analysis:</span>
        {risk.reason}
      </p>
      
      <div className="space-y-3">
        {risk.suggestions.map((s: any, idx: number) => (
          <div key={idx} className="group flex items-start justify-between bg-blue-50/30 hover:bg-blue-50 border border-blue-100/30 p-4 rounded-xl transition-all">
            <div className="flex-grow pr-6">
              <span className="text-[10px] font-black text-blue-600 bg-blue-100 px-2 py-1 rounded-md mr-3 align-middle uppercase">
                {s.label}
              </span>
              <span className="text-sm text-blue-900 font-bold leading-relaxed">{s.text}</span>
            </div>
            <button 
              onClick={() => handleCopy(s.text, idx)}
              className="flex-shrink-0 text-blue-400 hover:text-blue-700 transition-colors"
            >
              {copied === idx ? (
                <span className="text-[10px] font-black text-green-600">COPIED</span>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
