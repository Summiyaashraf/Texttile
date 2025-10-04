import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import Footer from "@/components/Footer";
import CompanyIntro from "@/components/CompanyIntro";
import ChatWidget from "@/components/ChatWidget";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-[80px]">
        <HeroSlider />
        <AboutSection />
        <ProductsSection />
        <CompanyIntro />
        <WhyChooseUs />
        <ChatWidget />
      </main>
      <Footer />
    </>
  );
}
