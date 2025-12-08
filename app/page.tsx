import { ThreeBackground } from "@/components/three-background";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";
import { Stats } from "@/components/stats";
import { UseCases } from "@/components/use-cases";
import { Roadmap } from "@/components/roadmap";
import { CTASection } from "@/components/cta-section";
import { HowItWorks } from "@/components/how-it-works";
import { StatsMetrics } from "@/components/stats-metrics";
import { FHEPipeline } from "@/components/fhe-pipeline";
import { DashboardPreview } from "@/components/dashboard-preview";
import { PrivacyModeSelector } from "@/components/privacy-mode-selector";
import { ContractDisplay } from "@/components/contract-display";
import { FAQSection } from "@/components/faq-section";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden selection:bg-cyan-500/30">
      <ThreeBackground />
      <Hero />
      <StatsMetrics />
      <FHEPipeline />
      <Stats />
      <HowItWorks />
      <Features />
      <DashboardPreview />
      <PrivacyModeSelector />
      <UseCases />
      <ContractDisplay />
      <Roadmap />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
