import HeroSection from "@/components/home/hero-section";
import CategoriesSection from "@/components/home/categories-section";
import WhyChooseUs from "@/components/home/why-choose-us";
import HowItWorks from "@/components/home/how-it-works";
import RecyclingAwareness from "@/components/home/recycling-awareness";
import ImpactStats from "@/components/home/ImpactStats";
import CorporatePartners from "@/components/home/CorporatePartners";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <CategoriesSection />
      <WhyChooseUs />
      <HowItWorks />
      <ImpactStats />
      <CorporatePartners />
      <RecyclingAwareness />
    </main>
  );
}