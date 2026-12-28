import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/projects/ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const projectsRef = useRef(null);

  const projects = [
    {
      image1:
        "https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg",
    },
  ];

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".project-card");

      // Heading animation
      gsap.from(".projects-heading", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".projects-heading",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      // Project card scroll animation
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 100,
            opacity: 0,
            scale: 0.96,
            clipPath: "inset(10% 0% 10% 0%)",
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 35%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: projectsRef },
  );

  return (
    <main
      ref={projectsRef}
      className="w-full overflow-hidden bg-white px-3 pb-20 text-black lg:px-6"
    >
      {/* Heading */}
      <section className="flex min-h-[55vh] items-end pb-8 pt-32 lg:min-h-[75vh] lg:pb-12">
        <div className="w-full overflow-hidden">
          <p className="mb-4 font-[font1] text-xs uppercase tracking-[0.3em] text-gray-400 lg:text-sm">
            Our selected work — 2024 / 2026
          </p>

          <h1 className="projects-heading font-[font2] text-[18vw] uppercase leading-[0.8] tracking-[-0.07em] lg:text-[15vw]">
            Projets<span className="text-[#D3FD50]">.</span>
          </h1>
        </div>
      </section>

      {/* Project Cards */}
      <section className="flex flex-col gap-5 lg:gap-8">
        {projects.map((project, index) => (
          <div key={index} className="project-card w-full">
            <div className="flex w-full flex-col gap-3 lg:h-[780px] lg:flex-row lg:gap-4">
              <ProjectCard image1={project.image1} image2={project.image2} />
            </div>

            <div className="mt-3 flex items-center justify-between border-b border-white/30 pb-3 font-[font1] text-xs uppercase tracking-wider text-gray-400 lg:text-sm">
              <span>Selected project — 0{index + 1}</span>
              <span>Creative work ↗</span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Projects;
