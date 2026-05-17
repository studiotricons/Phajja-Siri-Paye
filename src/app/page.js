import AboutSection from "@/sections/About";
import Footer from "@/sections/Footer";
import HeroSection from "@/sections/Hero";
import MenuSection from "@/sections/MenuSection";
import Navbar from "@/sections/Navbar";
import ReviewsSection from "@/sections/ReviewsSection";
import SocialVideosSection from "@/sections/SocialVideosSection";


export default function Home() {
  return (
    <main className="transition-colors">
      <Navbar />
      <HeroSection />
      <AboutSection/>
      <MenuSection/>
      <SocialVideosSection/>
      <ReviewsSection/>
      <Footer/>
    </main>
  );
}
