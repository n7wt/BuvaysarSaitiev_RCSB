import { AboutCenter } from "@/components/sections/AboutCenter";
import { Architecture } from "@/components/sections/Architecture";
import { Hero } from "@/components/sections/Hero";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { MainCarousel } from "@/components/sections/MainCarousel";
import { Stats } from "@/components/sections/Stats";

export default function Home() {
  return (
    <>
      <Hero />
      <MainCarousel />
      <AboutCenter />
      <Infrastructure />
      <Stats />
      <Architecture />
    </>
  );
}

