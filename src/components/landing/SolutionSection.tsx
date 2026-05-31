export default function SolutionSection() {
  const steps = [
    { label: '测试 Case', desc: '准备真实业务场景问题' },
    { label: '标准答案 / 期望工具调用', desc: '定义评测基准' },
    { label: 'Agent V1 / V2 回答对比', desc: '批量获取 Agent 输出' },
    { label: '多维评分', desc: '从 6 个维度评估' },
    { label: 'Bad Case 归因', desc: '定位失败根因' },
    { label: '优化建议', desc: '输出改进方向' },
    { label: '版本评测看板', desc: '追踪优化效果' },
  ];

  return (
    <section id="solution" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-label">Solution</span>
          <h2 className="section-title mt-2">解决方案</h2>
          <p className="section-subtitle mt-4 max-w-2xl mx-auto">
            通过一套可配置的 Agent 评测工作台，将测试 Case、标准答案、期望工具调用、
            Agent V1/V2 输出、多维评分、Bad Case 归因和优化建议串成闭环。
          </p>
        </div>

        {/* Core workflow */}
        <div className="bg-surface-50 rounded-2xl p-8 mb-12 border border-surface-100">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center text-white text-sm font-semibold mb-2 shadow-card">
                    {index + 1}
                  </div>
                  <div className="text-xs font-medium text-surface-700 text-center max-w-[80px]">{step.label}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-6 h-0.5 bg-surface-200 mx-1 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key highlight */}
        <div className="bg-gradient-to-r from-brand-50 to-accent-50 rounded-2xl p-8 border border-brand-100">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-500 flex-shrink-0 shadow-card border border-brand-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-surface-900 mb-2">
                这不是一个聊天机器人，而是一个用于评测和优化 Agent 的内部工作台
              </h3>
              <p className="text-sm text-surface-600 leading-relaxed">
                本产品面向交易平台内部 AI 产品、运营质检和算法团队，帮助评估 Agent 在真实业务场景中的
                任务完成度、工具调用准确性、风险控制能力，并通过 Bad Case 归因推动下一版 Agent 优化。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}