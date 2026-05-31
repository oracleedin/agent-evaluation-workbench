import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">进入 Agent 评测工作台，查看完整交互 Demo</h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
          当前 Demo 使用模拟 Case 和 Mock Agent 输出，重点展示产品流程、评测体系和交互闭环；
          真实业务中可接入不同 Agent API 或模型版本进行批量评测。
        </p>

        <Link
          to="/workbench"
          className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          进入 Demo 工作台
        </Link>

        <div className="mt-8 text-sm text-blue-200">
          当前 Demo 使用模拟 Case 和 Mock Agent 输出，不含真实平台数据
        </div>
      </div>
    </section>
  );
}