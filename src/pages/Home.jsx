import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Video from "../components/home/Video";
import HomeHeroText from "../components/home/HomeHeroText";
import HomeBottomText from "../components/home/HomeBottomText";

const Home = () => {
  const homeRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      tl.from(".home-bg", {
        scale: 1.15,
        opacity: 0,
        duration: 1.5,
      })

        .from(
          ".hero-line",
          {
            y: 120,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
          },
          "-=1",
        )

        .from(
          ".hero-video",
          {
            scale: 0,
            opacity: 0,
            duration: 0.9,
            ease: "back.out(1.7)",
          },
          "-=0.7",
        )

        .from(
          ".home-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5",
        )

        .from(
          ".home-btn",
          {
            y: 60,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
          },
          "-=0.6",
        );
    },
    { scope: homeRef },
  );

  return (
    <div ref={homeRef} className="home-page text-white">
      <div className="home-bg">
        <Video />
      </div>

      <div className="home-content">
        <HomeHeroText />

        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
