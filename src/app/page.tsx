import HeroNotebook from "@/components/home/HeroNotebook";
import WorksShowcase from "@/components/home/WorksShowcase";
import BeliefsCanvas from "@/components/home/BeliefsCanvas";
import LookForSection from "@/components/home/LookForSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 sm:px-8 pt-6">
      <HeroNotebook />
      <WorksShowcase />
      <BeliefsCanvas />
      <LookForSection />
      <Footer />
    </main>
  );
}
