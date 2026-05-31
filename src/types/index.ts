export type Scenario = '售后客服' | '商家经营' | '风险审核';

export type RiskLevel = '低风险' | '中风险' | '高风险';

export type EvaluationStatus =
  | 'V2 明显优于 V1'
  | 'V2 略优于 V1'
  | 'V1/V2 差异不明显'
  | '仍需优化';

export interface ScoreCard {
  taskCompletion: number;
  factualAccuracy: number;
  toolUse: number;
  processCompliance: number;
  riskControl: number;
  languageExperience: number;
  totalScore: number;
}

export interface AgentAnswer {
  versionName: string;
  versionType: '当前版本' | '候选版本';
  answer: string;
  toolCalls: string[];
  summary: string;
  score: ScoreCard;
}

export interface EvaluationResult {
  status: EvaluationStatus;
  errorTypes: string[];
  rootCauses: string[];
  failureReason: string;
  impactRisk: string;
  optimizationSuggestions: string[];
}

export interface EvaluationCase {
  id: string;
  scenario: Scenario;
  riskLevel: RiskLevel;
  title: string;
  userQuestion: string;
  businessContext: string;
  standardAnswer: string;
  expectedProcess: string[];
  expectedTools: string[];
  riskNotes: string[];
  agentV1: AgentAnswer;
  agentV2: AgentAnswer;
  evaluation: EvaluationResult;
}

export type ErrorType =
  | '意图识别错误'
  | '工具调用缺失'
  | '工具调用错误'
  | '业务规则理解错误'
  | '幻觉回答'
  | '回答不完整'
  | '过度承诺'
  | '安全风险'
  | '应该转人工但未转人工'
  | '语言体验差'
  | '数据诊断不完整'
  | '风险解释不足';

export type RootCause =
  | 'Prompt 约束不足'
  | '业务规则缺失'
  | '知识库覆盖不足'
  | '工具调用链路缺失'
  | '模型理解能力不足'
  | '风险策略配置不足';

export type OptimizationType =
  | 'Prompt 优化'
  | '工具调用策略优化'
  | '知识库补充'
  | '业务规则补充'
  | '人工转接策略优化'
  | '风险话术优化'
  | '回归测试集补充';

export interface DashboardStats {
  v1AvgScore: number;
  v2AvgScore: number;
  improvement: number;
  overallPassRate: number;
  highRiskPassRate: number;
  toolCallAccuracy: number;
  hallucinationRate: number;
  humanTransferHitRate: number;
  badCaseCount: number;
  topErrorTypes: { type: string; count: number }[];
}