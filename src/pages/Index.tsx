import { MotionConfig } from "framer-motion";
import HomeHero from "@/components/home/HomeHero";
import HomeMission from "@/components/home/HomeMission";
import HomeCards from "@/components/home/HomeCards";
import HomeCta from "@/components/home/HomeCta";

const Index = () => (
  // "user" honours the visitor's reduced-motion setting for every animation below
  <MotionConfig reducedMotion="user">
    <HomeHero />
    <HomeMission />
    <HomeCards />
    <HomeCta />
  </MotionConfig>
);

export default Index;
