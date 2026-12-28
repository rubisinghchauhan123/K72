import React, { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

import { NavbarColorContext, NavbarContext } from "../../context/NavContext";

const Navbar = () => {
  const navGreenRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

  const [navOpen, setNavOpen] = useContext(NavbarContext);
  const [navColor] = useContext(NavbarColorContext);

  const handleMouseEnter = () => {
    if (!navGreenRef.current) return;

    gsap.to(navGreenRef.current, {
      height: "100%",
      duration: 0.35,
      ease: "power2.out",
    });

    gsap.to([line1Ref.current, line2Ref.current], {
      backgroundColor: "#000",
      duration: 0.3,
    });
  };

  const handleMouseLeave = () => {
    if (!navGreenRef.current) return;

    gsap.to(navGreenRef.current, {
      height: "0%",
      duration: 0.35,
      ease: "power2.out",
    });

    gsap.to([line1Ref.current, line2Ref.current], {
      backgroundColor: "#fff",
      duration: 0.3,
    });
  };

  return (
    <nav className="fixed top-0 left-0 z-40 flex w-full items-start justify-between">
      {/* Clickable Logo */}
      <Link to="/" aria-label="Go to homepage" className="block p-2 lg:p-5">
        <div className="w-24 lg:w-36">
          <svg
            className="w-full"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 103 44"
          >
            <path
              fill={navColor}
              fillRule="evenodd"
              d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
            />
          </svg>
        </div>
      </Link>

      {/* Hamburger Button */}
      <button
        type="button"
        aria-label={navOpen ? "Navigation open" : "Open navigation"}
        aria-expanded={navOpen}
        onClick={() => setNavOpen(true)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative z-50 h-10 w-48 cursor-pointer overflow-hidden bg-black lg:h-16 lg:w-[16vw]"
      >
        <div
          ref={navGreenRef}
          className="absolute top-0 left-0 h-0 w-full bg-[#D3FD50]"
        />

        <div className="relative flex h-full flex-col items-end justify-center gap-1 px-8 lg:gap-1.5 lg:px-12">
          <div ref={line1Ref} className="h-0.5 w-12 bg-white lg:w-18" />

          <div ref={line2Ref} className="h-0.5 w-6 bg-white lg:w-10" />
        </div>
      </button>
    </nav>
  );
};

export default Navbar;
