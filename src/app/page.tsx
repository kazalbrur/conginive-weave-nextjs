import Blog from "@/components/Blog";
import Capabilities from "@/components/Capabilities";
import FeatureBanners from "@/components/FeatureBanners";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Partners from "@/components/Partners";
import PricingPlans from "@/components/PricingPlans";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content Container */}
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <Hero />
        <FeatureBanners />
        <Capabilities />
        <HowItWorks />
        <PricingPlans />
        <Testimonials />
        <Blog />
        <Partners />
      </div>
      <Footer />
    </div>
  );
}
