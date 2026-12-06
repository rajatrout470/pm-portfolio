import Nav from "@/components/Nav";
import WelcomeBanner from "@/components/WelcomeBanner";
import Hero from "@/components/Hero";
import WorkPreview from "@/components/WorkPreview";
import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Experience from "@/components/Experience";
import ToolsSkills from "@/components/ToolsSkills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <WelcomeBanner />
      <main className="mx-auto w-full max-w-6xl px-5 sm:px-10 lg:px-16">
        <Hero />
        <WorkPreview />
        <About />
        <CaseStudies />
        <Experience />
        <ToolsSkills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
