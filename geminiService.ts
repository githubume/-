
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport, ContractBackground, RiskLevel, AnalysisMode } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overallLevel: { type: Type.STRING, description: "LOW, MEDIUM, or HIGH" },
    redRisks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          reason: { type: Type.STRING },
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING }
              },
              required: ["label", "text"]
            }
          }
        },
        required: ["title", "reason", "suggestions"]
      }
    },
    yellowRisks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          reason: { type: Type.STRING },
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING }
              },
              required: ["label", "text"]
            }
          }
        },
        required: ["title", "reason", "suggestions"]
      }
    },
    missingClauses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Missing terms for contracts, or Missing Evidence/Action points for cases"
    },
    triggerLawyer: { type: Type.BOOLEAN },
    lawyerTriggers: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    summary: { type: Type.STRING }
  },
  required: ["overallLevel", "redRisks", "yellowRisks", "missingClauses", "triggerLawyer", "lawyerTriggers", "summary"]
};

export const analyzeCore = async (
  mode: AnalysisMode,
  text: string,
  background: ContractBackground
): Promise<AnalysisReport> => {
  const isContract = mode === 'CONTRACT';
  
  const systemInstruction = isContract 
    ? "你是一个专业的法务合同预筛器。定位：合规第一站，提供可控、可留痕的非法律意见。任务：识别合同风险，给出修改建议。"
    : "你是一个专业的案情法律辅导器。定位：合规第一站，提供案情诊断、风险点识别及行动对策（非正式法律意见）。";

  const prompt = `
    ${systemInstruction}
    
    分析对象：${isContract ? '合同条款文本' : '案情/问题描述'}
    背景信息：
    - ${isContract ? '合同类型' : '涉及领域'}：${isContract ? background.type : background.legalArea}
    - 我的角色/处境：${background.myRole}
    - 涉及金额：${background.amountRange}
    - 紧迫程度：${background.urgency}
    
    红线升级机制（符合以下任一请设置 triggerLawyer: true）：
    ${isContract 
      ? "1.无限责任 2.IP权丧失 3.单方不对等解除权 4.管辖地严重不利 5.验收主观陷阱" 
      : "1.刑事法律风险 2.证据灭失紧迫性 3.诉讼时效即将届满 4.涉及国家/商业秘密 5.对方采取激进保全手段"}
    
    请严格按 JSON 格式输出结果。
    
    具体内容：
    ${text.substring(0, 10000)}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA as any,
      thinkingConfig: { thinkingBudget: 4000 }
    },
  });

  const rawResult = JSON.parse(response.text);
  
  return {
    ...rawResult,
    mode,
    auditInfo: {
      version: "v1.1.0-DualMode",
      timestamp: new Date().toLocaleString(),
      traceId: `TID-${mode.charAt(0)}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      summary: rawResult.summary
    }
  };
};
