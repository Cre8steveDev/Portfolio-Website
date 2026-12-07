import React from "react";
import HeroSection from "../components/HeroSection";
import SkillList from "../components/SkillList";
import SkillsIProvide from "../components/SkillsIProvide";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <SkillList />
      <SkillsIProvide />
    </div>
  );
};

export default Home;
