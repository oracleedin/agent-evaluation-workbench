export default function ProblemSection() {
  const problems = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: '回答看起来合理，但没有真正解决用户问题',
      description: 'Agent 输出的文字流畅自然，但缺乏业务判断能力，无法真正完成用户任务。',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: '没有调用必要业务工具，直接生成不可靠结论',
      description: 'Agent 跳过查询步骤直接给出结论，在没有订单状态、赔付规则等关键信息时做出承诺。',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      title: '高风险场景下过度承诺，如直接承诺退款/赔付',
      description: '在未确认订单状态、用户资质等关键信息前，Agent 直接承诺赔偿，可能导致业务损失。',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: '缺少 Bad Case 归因，无法判断下一版该优化什么',
      description: '无法判断是 Prompt 约束不足、工具调用链路缺失，还是知识库覆盖不足导致的失败。',
    },
  ];

  return (
    <section className="py-20 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-label">Background</span>
          <h2 className="section-title mt-2">问题背景</h2>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">
            大模型 Agent 看起来能回答问题，不代表它能直接上线。在交易平台场景中，
            Agent 可能面对退款赔付、商家经营、风险审核等高责任任务。
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="card-interactive p-5 group"
            >
              <div className="w-10 h-10 bg-red-50 group-hover:bg-red-100 rounded-xl flex items-center justify-center text-red-500 mb-4 transition-colors">
                {problem.icon}
              </div>
              <h3 className="font-semibold text-surface-900 mb-2 text-sm leading-snug">{problem.title}</h3>
              <p className="text-sm text-surface-500 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}