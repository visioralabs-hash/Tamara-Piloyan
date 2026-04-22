import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen">
        <div className="noise-overlay" />
        <Navbar />
        <Hero />
        <Works />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
