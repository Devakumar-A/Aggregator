import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { GoldenHorizon } from "@/components/transitions/GoldenHorizon";
import { ChallengesSection } from "@/components/sections/ChallengesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { PartnershipProcess } from "@/components/sections/PartnershipProcess";
import { BenefitsSection } from "@/components/sections/benefits/BenefitsSection";
import { PropertyTypesSection } from "@/components/sections/PropertyTypesSection";
import { PlatformShowcase } from "@/components/sections/PlatformShowcase";
import { CommercialModel } from "@/components/sections/CommercialModel";
import { PartnershipForm } from "@/components/sections/PartnershipForm";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/layout/Footer";
import { SECTION_IDS } from "@/lib/constants";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Starlight Hotels",
  url: "https://aggregator.starlighthotels.in/",
};

export default function Home() {
  return (
    <div id={SECTION_IDS.home} className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <Navbar />

      <main className="flex-1">
        <GoldenHorizon hero={<HeroSection />} />
        <ChallengesSection />
        <SolutionsSection />
        <TechnologySection />
        <PartnershipProcess />
        <BenefitsSection />
        <PropertyTypesSection />
        <PlatformShowcase />
        <CommercialModel />
        <PartnershipForm />
        <FAQSection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
