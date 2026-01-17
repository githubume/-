
import React, { useState, useCallback } from 'react';
import { Step, ContractBackground, AnalysisReport, AnalysisMode } from './types';
import { analyzeCore } from './geminiService';
import { InputSection } from './components/InputSection';
import { QuestionsSection } from './components/QuestionsSection';
import { ReportSection } from './components/ReportSection';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('INPUT');
  const [mode, setMode] = useState<AnalysisMode>('CONTRACT');
  const [contractText, setContractText] = useState('');
  const [background, setBackground] = useState<ContractBackground>({
    type: '采购合同',
    myRole: '甲方',
    amountRange: '0-10万',
    urgency: '一周内',
    negotiationPower: '平等协商',
    legalArea: '民商事争议'
  });
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeCore(mode, contractText, background);
      setReport(result);
      setStep('REPORT');
    } catch (err) {
      console.error(err);
      setError("分析过程中出现错误，请检查网络或稍后重试。");
    } finally {
      setLoading(false);
    }
  }, [mode, contractText, background]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold sticky top-0 z-50 shadow-md">
        合规第一站：法律风险预筛（非法律意见）· 仅供内部参考
      </header>

      <nav className="bg-white border-b border-gray-200 py-4 px-6 sticky top-[36px] z-40 shadow-sm">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold">L</div>
            <h1 className="text-xl font-bold tracking-tight text-gray-800">LegalGuard <span className="text-blue-600 font-medium text-sm">Pro</span></h1>
          </div>
          <StepIndicator currentStep={step} />
        </div>
      </nav>

      <main className="flex-grow max-w-5xl mx-auto w-full p-4 md:p-8">
        {step === 'INPUT' && (
          <InputSection 
            text={contractText} 
            setText={setContractText} 
            mode={mode}
            setMode={setMode}
            onNext={() => setStep('QUESTIONS')} 
          />
        )}

        {step === 'QUESTIONS' && (
          <QuestionsSection 
            mode={mode}
            background={background} 
            setBackground={setBackground} 
            onBack={() => setStep('INPUT')}
            onStart={handleStartAnalysis}
            loading={loading}
          />
        )}

        {step === 'REPORT' && report && (
          <ReportSection 
            report={report} 
            onReset={() => {
              setStep('INPUT');
              setReport(null);
              setContractText('');
            }} 
          />
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            {error}
          </div>
        )}
      </main>

      <footer className="bg-gray-100 border-t border-gray-200 py-6 px-4">
        <div className="max-w-5xl mx-auto text-center text-gray-400 text-[10px] uppercase tracking-widest">
          <p>© 2024 LegalGuard System · Controlled · Traceable · Upgradable</p>
        </div>
      </footer>
    </div>
  );
};

const StepIndicator: React.FC<{ currentStep: Step }> = ({ currentStep }) => {
  const steps = [
    { id: 'INPUT', label: '输入' },
    { id: 'QUESTIONS', label: '背景' },
    { id: 'REPORT', label: '报告' }
  ];

  return (
    <div className="flex space-x-4 md:space-x-8">
      {steps.map((s, idx) => (
        <div 
          key={s.id} 
          className={`flex items-center text-xs md:text-sm font-bold transition-colors ${
            currentStep === s.id ? 'text-blue-600' : 'text-gray-300'
          }`}
        >
          <span className={`w-5 h-5 rounded-full flex items-center justify-center mr-2 text-[10px] border ${
            currentStep === s.id ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-200'
          }`}>{idx + 1}</span>
          <span className="hidden sm:inline">{s.label}</span>
        </div>
      ))}
    </div>
  );
};

export default App;
