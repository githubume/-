
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport, ContractBackground, RiskLevel } from "./types";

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
      items: { type: Type.STRING }
    },
    triggerLawyer: { type: Type.BOOLEAN },
    lawyerTriggers: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    summary: { type: Type.STRING, description: "A brief summary of the contract content for audit purposes" }
  },
  required: ["overallLevel", "redRisks", "yellowRisks", "missingClauses", "triggerLawyer", "lawyerTriggers", "summary"]
};

export const analyzeContract = async (
  text: string,
  background: ContractBackground
): Promise<AnalysisReport> => {
  const prompt = `
    你是一个专业的法务合同预筛器。
    任务：分析以下合同文本，识别法律风险。
    
    定位：合同风险预筛（非法律意见）。
    背景信息：
    - 合同类型：${background.type}
    - 我的角色：${background.myRole}
    - 金额区间：${background.amountRange}
    - 紧迫程度：${background.urgency}
    - 谈判地位：${background.negotiationPower}
    
    红线升级机制（如果触发，必须在 triggerLawyer 中标记为 true）：
    1. 无限责任或责任限额远超合同金额
    2. 知识产权(IP)全归对方
    3. 对方拥有单方解除权且不予赔偿
    4. 验收标准完全由对方主观决定
    5. 争议管辖地明显不利且处于不可更改状态
    
    请严格按照定义的 JSON Schema 输出分析结果。
    合同文本内容：
    ${text.substring(0, 10000)} // 截断防止超出 token 限制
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
    auditInfo: {
      version: "v1.0.4-MVP",
      timestamp: new Date().toLocaleString(),
      traceId: `TRACE-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      summary: rawResult.summary
    }
  };
};
