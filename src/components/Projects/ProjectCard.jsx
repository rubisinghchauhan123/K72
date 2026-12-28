import React from "react";

const ProjectCard = ({ image1, image2 }) => {
  const images = [image1, image2];

  return (
    <>
      {images.map((image, index) => (
        <div
          key={index}
          className="group relative h-[350px] w-full overflow-hidden rounded-none transition-all duration-700 ease-in-out hover:rounded-[50px] lg:h-full lg:w-1/2"
        >
          <img
            className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            src={image}
            alt={`Project ${index + 1}`}
            loading="lazy"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <h2 className="rounded-full border-2 border-white px-6 py-3 text-center font-[font1] text-2xl uppercase text-white sm:text-4xl lg:border-4 lg:px-8 lg:py-4 lg:text-6xl">
              Voir le projet
            </h2>
          </div>
        </div>
      ))}
    </>
  );
};

export default ProjectCard;
