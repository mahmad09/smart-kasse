import ContactCTASection from "@/components/sections/ContactCTASection";
import FAQSection from "@/components/sections/FAQSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import HeroSection from "@/components/sections/HeroSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import PosInventorySection from "@/components/sections/PosInventorySection";
import PricingCTASection from "@/components/sections/PricingCTASection";
import WorkflowSection from "@/components/sections/WorkflowSection";
import SEO from "@/components/SEO";
import { seo } from "@/data/seo";

const HomePage = () => {
    return (
        <>
            <SEO {...seo.home} />
            <HeroSection />
            <FeaturesSection />
            <WorkflowSection />
            <PosInventorySection />
            <IndustriesSection />
            <PricingCTASection />
            <FAQSection />
            <ContactCTASection />
        </>
    );
};

export default HomePage;