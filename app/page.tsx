import About from "@/components/About";
import Cloud from "@/components/Cloud";
import Flow from "@/components/Flow";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import RevealObserver from "@/components/RevealObserver";
import Service from "@/components/Service";
import SideNav from "@/components/SideNav";
import Skills from "@/components/Skills";
import Stack from "@/components/Stack";
import Strength from "@/components/Strength";
import Works from "@/components/Works";

export default function Home() {
  return (
    <>
      <SideNav />
      <div className="page">
        <main>
          <Hero />
          <Service />
          <Works />
          <Skills />
          <Stack />
          <Cloud />
          <About />
          <Strength />
          <Flow />
        </main>
        <Footer />
      </div>
      <RevealObserver />
    </>
  );
}
