import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="home-hero font-[font1]">
      <div className="hero-line">L'étincelle</div>

      <div className="hero-line hero-middle">
        <span>qui</span>

        <div className="hero-video">
          <Video />
        </div>

        <span>génère</span>
      </div>

      <div className="hero-line">la créativité</div>
    </div>
  );
};

export default HomeHeroText;
