const tools = [
  { name: 'ChatGPT', role: '产品定位、PRD、字段体系、评测规则设计' },
  { name: 'Claude Code', role: 'React + TypeScript 前端 Demo 生成' },
  { name: 'Cursor', role: '组件调试、交互优化、样式修改' },
  { name: 'Codex', role: '代码审查、构建错误修复、README 优化' },
  { name: 'GitHub', role: '源码管理' },
  { name: 'Vercel', role: '线上部署与作品集链接交付' },
];

export default function AIWorkflowSection() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">AI Workflow / Vibe Coding 过程</h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            本项目通过 AI 工具完成从产品定义到 Demo 落地，将 AI 工具嵌入产品经理工作流
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-5 border border-slate-700"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 font-mono text-sm">
                  {index + 1}
                </div>
                <span className="font-semibold text-white">{tool.name}</span>
              </div>
              <p className="text-sm text-slate-400">{tool.role}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-xl p-6 border border-blue-500/20">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">重点表达</h3>
              <p className="text-slate-400">
                本项目不是单纯让 AI 写页面，而是将 AI 工具嵌入产品经理工作流：需求拆解、PRD、原型、
                代码生成、调试、构建、部署和作品集说明。每个环节都有人的判断和决策。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}