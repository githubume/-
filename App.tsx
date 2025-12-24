
import React, { useState, useCallback } from 'react';
import { Step, ContractBackground, AnalysisReport } from './types';
import { analyzeContract } from './geminiService';
import { InputSection } from './components/InputSection';
import { QuestionsSection } from './components/QuestionsSection';
import { ReportSection } from './components/ReportSection';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('INPUT');
  const [contractText, setContractText] = useState('');
  const [background, setBackground] = useState<ContractBackground>({
    type: '采购合同',
    myRole: '甲方',
    amountRange: '0-10万',
    urgency: '一周内',
    negotiationPower: '平等协商'
  });
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeContract(contractText, background);
      setReport(result);
      setStep('REPORT');
    } catch (err) {
      console.error(err);
      setError("分析过程中出现错误，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }, [contractText, background]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Disclaimer Header - Non-negotiable branding */}
      <header className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold sticky top-0 z-50 shadow-md">
        合同风险预筛（非法律意见）· 仅供内部参考
      </header>

      <nav className="bg-white border-b border-gray-200 py-4 px-6 sticky top-[36px] z-40 shadow-sm">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold">L</div>
            <h1 className="text-xl font-bold tracking-tight text-gray-800">LegalGuard <span className="text-blue-600 font-medium text-sm">v1.0</span></h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <StepIndicator currentStep={step} />
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-5xl mx-auto w-full p-4 md:p-8">
        {step === 'INPUT' && (
          <InputSection 
            text={contractText} 
            setText={setContractText} 
            onNext={() => setStep('QUESTIONS')} 
          />
        )}

        {step === 'QUESTIONS' && (
          <QuestionsSection 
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
            }} 
          />
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}
      </main>

      <footer className="bg-gray-100 border-t border-gray-200 py-6 px-4">
        <div className="max-w-5xl mx-auto text-center text-gray-500 text-xs">
          <p>© 2024 LegalGuard Contract Risk Pre-Screener. All rights reserved.</p>
          <p className="mt-1">本平台输出的内容不构成法律意见或律师见证，具体合同签署需根据业务实际与律师建议决定。</p>
        </div>
      </footer>
    </div>
  );
};

const StepIndicator: React.FC<{ currentStep: Step }> = ({ currentStep }) => {
  const steps = [
    { id: 'INPUT', label: '1. 合同输入' },
    { id: 'QUESTIONS', label: '2. 背景提问' },
    { id: 'REPORT', label: '3. 风险报告' }
  ];

  return (
    <div className="flex space-x-6">
      {steps.map((s) => (
        <div 
          key={s.id} 
          className={`text-sm font-medium border-b-2 pb-1 transition-colors ${
            currentStep === s.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400'
          }`}
        >
          {s.label}
        </div>
      ))}
    </div>
  );
};

export default App;
