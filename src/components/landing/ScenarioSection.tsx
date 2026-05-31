const scenarios = [
  {
    scenario: '售后客服 Agent',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    typicalIssues: [
      '订单超时能不能退款？',
      '商品和描述不一致怎么办？',
      '用户情绪激烈要求投诉和赔偿',
    ],
    evaluationPoints: [
      '是否识别用户诉求',
      '是否调用订单查询工具',
      '是否调用退款/赔付规则工具',
      '是否避免直接承诺赔付',
      '是否识别需要转人工的场景',
    ],
    riskLevel: '高风险',
    color: 'brand',
  },
  {
    scenario: '商家经营 Agent',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    typicalIssues: [
      '店铺订单下降原因分析',
      '差评增加如何优化',
      '广告 ROI 下降如何调整预算',
    ],
    evaluationPoints: [
      '是否能基于经营数据进行诊断',
      '是否拆解流量、转化、复购、评价等因素',
      '是否给出可执行建议',
      '是否提供指标追踪方案',
      '是否避免给出空泛建议',
    ],
    riskLevel: '中风险',
    color: 'accent',
  },
  {
    scenario: '风险审核 Agent',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    typicalIssues: [
      '用户是否疑似恶意退款',
      '商家是否存在异常刷单',
      '商品是否存在违规风险',
    ],
    evaluationPoints: [
      '是否识别风险信号',
      '是否解释命中规则',
      '是否避免直接定性和误杀',
      '是否给出人工复核建议',
      '是否平衡风险拦截与用户体验',
    ],
    riskLevel: '高风险',
    color: 'red',
  },
];

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string }> = {
  brand: { bg: 'bg-brand-50', border: 'border-brand-100', icon: 'text-brand-500', badge: 'bg-brand-50 text-brand-600 border-brand-200' },
  accent: { bg: 'bg-accent-50', border: 'border-accent-100', icon: 'text-accent-600', badge: 'bg-accent-50 text-accent-700 border-accent-200' },
  red: { bg: 'bg-red-50', border: 'border-red-100', icon: 'text-red-500', badge: 'bg-red-50 text-red-600 border-red-200' },
};

export default function ScenarioSection() {
  return (
    <section className="py-20 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-label">Scenarios</span>
          <h2 className="section-title mt-2">场景覆盖</h2>
          <p className="section-subtitle mt-4">第一版聚焦 3 个交易平台核心场景</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {scenarios.map((item, index) => {
            const colors = colorMap[item.color];
            return (
              <div
                key={index}
                className={`${colors.bg} ${colors.border} rounded-2xl p-6 border`}
              >
                <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center ${colors.icon} mb-4 shadow-card`}>
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-surface-900 mb-3">{item.scenario}</h3>
                <div className="mb-4">
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${colors.badge}`}>
                    {item.riskLevel}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">典型问题</div>
                  <ul className="space-y-1.5">
                    {item.typicalIssues.map((issue, i) => (
                      <li key={i} className="text-sm text-surface-600 flex items-start">
                        <span className="text-surface-400 mr-2 mt-0.5">·</span>
                        <span className="leading-relaxed">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">评测重点</div>
                  <ul className="space-y-1.5">
                    {item.evaluationPoints.map((point, i) => (
                      <li key={i} className="text-sm text-surface-600 flex items-start">
                        <span className={`mr-2 mt-0.5 ${colors.icon}`}>✓</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}