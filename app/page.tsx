import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatYoullLearn from "./components/WhatYoullLearn";
import WeeklyRoadmap from "./components/WeeklyRoadmap";
import RealityCheck from "./components/RealityCheck";
import CapstoneProjects from "./components/CapstoneProjects";
import ToolsEcosystem from "./components/ToolsEcosystem";
import HiringReadiness from "./components/HiringReadiness";
import FinalOutcome from "./components/FinalOutcome";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#0a0a0f" }}>
      <Navbar />
      <Hero />
      <div className="divider" />
      <WhatYoullLearn />
      <div className="divider" />
      <WeeklyRoadmap />
      <div className="divider" />
      <CapstoneProjects />
      <div className="divider" />
      <ToolsEcosystem />
      <div className="divider" />
      <RealityCheck />
      <div className="divider" />
      <HiringReadiness />
      <div className="divider" />
      <FinalOutcome />
      <Footer />
    </main>
  );
}
