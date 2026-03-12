import HeroSection from "./components/HeroSection";
import PlannerBenefits from "./components/PlannerBenefits";
import WhySection from "./components/WhySection";
import ResourcesPreview from "./components/ResourcesPreview";
import LearnPreview from "./components/LearnPreview";
import ProductsPreview from "./components/ProductsPreview";
import MembershipPreview from "./components/MembershipPreview";
import FinalCTA from "./components/FinalCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-950 via-green-900 to-emerald-950 text-white">
      <HeroSection />
      <PlannerBenefits />
      <WhySection />
      <ResourcesPreview />
      <LearnPreview />
      <ProductsPreview />
      <MembershipPreview />
      <FinalCTA />
    </div>
  );
}
