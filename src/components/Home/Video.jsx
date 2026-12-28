import React from "react";

const Video = () => {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className="w-full h-full object-cover"
    >
      <source src="../public/hero-video.mp4" type="video/mp4" />
    </video>
  );
};

export default Video;
