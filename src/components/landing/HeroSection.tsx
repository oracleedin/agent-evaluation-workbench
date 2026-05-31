import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse" />
              AI 产品 Demo · 求职作品集
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              交易平台 Agent 评测与
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
                优化工作台
              </span>
            </h1>

            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              面向售后客服、商家经营、风险审核等交易平台 Agent 场景，
              评估 Agent 的任务完成度、工具调用准确性、风险控制能力和用户体验表现。
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/workbench"
                className="inline-flex items-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-500/25"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                进入 Demo 工作台
              </Link>
              <a
                href="#solution"
                className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-lg transition-colors"
              >
                查看项目设计思路
              </a>
            </div>
          </div>

          {/* Right content - Product preview card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-teal-500/20 rounded-2xl blur-xl" />
            <div className="relative bg-slate-800/80 backdrop-blur border border-slate-700 rounded-xl p-6 shadow-2xl">
              <div className="text-sm text-slate-400 mb-4">评测预览</div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="text-xs text-slate-400 mb-1">Agent V1 平均分</div>
                  <div className="text-2xl font-bold text-slate-300">62</div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="text-xs text-slate-400 mb-1">Agent V2 平均分</div>
                  <div className="text-2xl font-bold text-emerald-400">84</div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="text-xs text-slate-400 mb-1">工具调用准确率提升</div>
                  <div className="text-2xl font-bold text-blue-400">+21%</div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="text-xs text-slate-400 mb-1">Bad Case 数量</div>
                  <div className="text-2xl font-bold text-amber-400">12</div>
                </div>

                <div className="col-span-2 bg-slate-700/50 rounded-lg p-4">
                  <div className="text-xs text-slate-400 mb-1">高风险 Case 通过率提升</div>
                  <div className="text-2xl font-bold text-teal-400">+18%</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="text-xs text-slate-500">
                  Demo 使用模拟 Case 和 Mock Agent 输出
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}