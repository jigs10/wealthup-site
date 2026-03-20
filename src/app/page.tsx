import Navbar from "@/app/components/layout/Navbar";
import Hero from "@/app/components/sections/Hero";
import BackedBy from "@/app/components/sections/TrustedBy";
import GrowWealth from "@/app/components/sections/GrowWealth";
import WhyWealthUp from "@/app/components/sections/WhyWealthUp";
import CtaBanner from "@/app/components/sections/CtaBanner";
import HowItWorks from "@/app/components/sections/HowItWorks";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#f8fbff]">
      <Navbar />
      <Hero />
      <BackedBy />
      <GrowWealth />
      <WhyWealthUp />
      <CtaBanner />
      <HowItWorks />
    </main>
  );
}