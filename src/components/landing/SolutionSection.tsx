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
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">解决方案</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            通过一套可配置的 Agent 评测工作台，将测试 Case、标准答案、期望工具调用、
            Agent V1/V2 输出、多维评分、Bad Case 归因和优化建议串成闭环。
          </p>
        </div>

        {/* Core workflow */}
        <div className="bg-slate-50 rounded-2xl p-8 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mb-2">
                    {index + 1}
                  </div>
                  <div className="text-sm font-medium text-slate-700 text-center">{step.label}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-8 h-0.5 bg-slate-300 mx-2 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key highlight */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl p-8 border border-blue-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                这不是一个聊天机器人，而是一个用于评测和优化 Agent 的内部工作台
              </h3>
              <p className="text-slate-600">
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