import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { BetaSection } from "@/components/sections/BetaSection";
import { CTASection } from "@/components/sections/CTASection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <FeaturesSection />
        <ProductShowcase />
        <IntegrationsSection />
        <PricingSection />
        <TeamSection />
        <BetaSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
