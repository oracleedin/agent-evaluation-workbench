import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-900 text-white">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgb(255,255,255) 1px, transparent 1px), linear-gradient(90deg, rgb(255,255,255) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      {/* Gradient orbs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-500/20 rounded-full blur-[128px]" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-500/20 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
              </span>
              AI 产品 Demo · 求职作品集
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
              交易平台 Agent 评测与
              <br />
              <span className="text-gradient-brand">优化工作台</span>
            </h1>

            <p className="text-lg text-surface-400 mb-10 leading-relaxed max-w-xl">
              面向售后客服、商家经营、风险审核等交易平台 Agent 场景，
              评估 Agent 的任务完成度、工具调用准确性、风险控制能力和用户体验表现。
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/workbench"
                className="btn-primary shadow-card-hover"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                进入 Demo 工作台
              </Link>
              <a
                href="#solution"
                className="btn-secondary border-surface-600 text-surface-300 hover:bg-surface-800 hover:text-white"
              >
                查看设计思路
              </a>
            </div>
          </div>

          {/* Right content - Product preview card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-accent-500/10 rounded-3xl blur-3xl" />
            <div className="relative bg-surface-800/80 backdrop-blur-xl border border-surface-700 rounded-2xl p-6 shadow-hero-glow">

              {/* Card header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">评测预览</div>
                    <div className="text-xs text-surface-500">Agent 版本对比</div>
                  </div>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  V2 提升中
                </span>
              </div>

              {/* Score comparison */}
              <div className="mb-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs text-surface-400">Agent V1</span>
                      <span className="text-sm font-semibold text-surface-400">62</span>
                    </div>
                    <div className="h-2 bg-surface-700 rounded-full overflow-hidden">
                      <div className="h-full bg-surface-500 rounded-full" style={{ width: '62%' }} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs text-brand-400">Agent V2</span>
                      <span className="text-sm font-bold text-brand-400">84</span>
                    </div>
                    <div className="h-2 bg-surface-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-brand-500 to-accent-500 rounded-full" style={{ width: '84%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-surface-700/50 rounded-xl p-3">
                  <div className="text-xs text-surface-400 mb-1">工具调用准确率</div>
                  <div className="text-lg font-bold text-white">+21%</div>
                </div>
                <div className="bg-surface-700/50 rounded-xl p-3">
                  <div className="text-xs text-surface-400 mb-1">Bad Case 数量</div>
                  <div className="text-lg font-bold text-amber-400">12</div>
                </div>
                <div className="col-span-2 bg-surface-700/50 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-surface-400 mb-0.5">高风险 Case 通过率提升</div>
                      <div className="text-lg font-bold text-emerald-400">+18%</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-xs text-emerald-400">显著提升</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-4 border-t border-surface-700">
                <div className="text-xs text-surface-500">
                  Demo 使用模拟 Case 和 Mock Agent 输出，不含真实平台数据
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}