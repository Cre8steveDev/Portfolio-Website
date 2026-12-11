import React from "react";
import HeroSection from "../components/HeroSection";
import SkillList from "../components/SkillList";
import SkillsIProvide from "../components/SkillsIProvide";
import FavouriteTools from "../components/FavouriteTools";
import AboutMeHome from "../components/AboutMeHome";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <SkillList />
      <SkillsIProvide />
      <FavouriteTools />
      <AboutMeHome />
    </div>
  );
};

export default Home;
