import HeroSection from './HeroSection';
import ProblemSection from './ProblemSection';
import SolutionSection from './SolutionSection';
import ScenarioSection from './ScenarioSection';
import FeatureSection from './FeatureSection';
import AIWorkflowSection from './AIWorkflowSection';
import CTASection from './CTASection';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ScenarioSection />
      <FeatureSection />
      <AIWorkflowSection />
      <CTASection />

      {/* Footer */}
      <footer className="py-8 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-slate-500">
            当前 Demo 使用模拟 Case 和 Mock Agent 输出，不含真实平台数据
          </p>
          <p className="text-sm text-slate-400 mt-2">
            Agent Evaluation Workbench for Transaction Platforms
          </p>
        </div>
      </footer>
    </div>
  );
}