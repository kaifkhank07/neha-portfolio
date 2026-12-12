import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import Intro from "@/components/home/Intro";
import GetInTouch from "@/components/ui/GetInTouch";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#ECE8DF]">
      <main className="pt-11 sm:pt-15">
        <Hero />
        <SelectedWork />
        <Intro />
        <GetInTouch />
      </main>
    </div>
  );
}
