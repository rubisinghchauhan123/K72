import React, { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavbarContext } from "../../context/NavContext";

const FullScreenNav = () => {
  const fullScreenRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);

  const navLinks = [
    { title: "Projets", path: "/projects" },
    { title: "Agence", path: "/agence" },
    { title: "Contact", path: "#" },
    { title: "Blogs", path: "#" },
  ];

  const images = [
    "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg",
    "https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg",
  ];

  useGSAP(
    () => {
      const menu = fullScreenRef.current;

      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
      });

      if (navOpen) {
        tl.set(menu, { display: "block" });

        tl.to(".stairing", {
          height: "100%",
          duration: 0.6,
          stagger: {
            amount: 0.3,
            from: "end",
          },
        });

        tl.fromTo(
          ".navlink",
          {
            opacity: 0,
            y: -20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
          },
          "-=0.2",
        );

        tl.fromTo(
          ".menu-item",
          {
            opacity: 0,
            y: 60,
            rotateX: 45,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.2",
        );
      } else {
        tl.to(".menu-item", {
          opacity: 0,
          y: -30,
          rotateX: -30,
          duration: 0.3,
          stagger: 0.05,
        });

        tl.to(
          ".navlink",
          {
            opacity: 0,
            y: -15,
            duration: 0.2,
          },
          "-=0.1",
        );

        tl.to(".stairing", {
          height: "0%",
          duration: 0.5,
          stagger: {
            amount: 0.2,
            from: "start",
          },
        });

        tl.set(menu, { display: "none" });
      }

      return () => tl.kill();
    },
    {
      scope: fullScreenRef,
      dependencies: [navOpen],
    },
  );

  const closeMenu = () => {
    setNavOpen(false);
  };

  return (
    <div
      ref={fullScreenRef}
      className="fullscreennav fixed inset-0 z-50 h-screen w-full overflow-y-auto overflow-x-hidden text-white"
      style={{ display: "none" }}
    >
      {/* Stair Animation */}
      <div className="absolute inset-0 flex">
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="stairing h-0 w-1/5 bg-black" />
        ))}
      </div>

      {/* Navigation Content */}
      <div className="relative z-10 min-h-full">
        {/* Logo and Close Button */}
        <div className="navlink flex w-full items-start justify-between p-3 lg:p-5">
          <div className="w-24 lg:w-36">
            <svg
              className="w-full"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 103 44"
            >
              <path
                fill="white"
                fillRule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              />
            </svg>
          </div>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
            className="group relative flex h-12 w-12 items-center justify-center cursor-pointer lg:h-16 lg:w-16"
          >
            <span className="absolute h-0.5 w-9 rotate-45 rounded-full bg-[#D3FD50] transition-transform duration-300 group-hover:rotate-[135deg] lg:w-12" />

            <span className="absolute h-0.5 w-9 -rotate-45 rounded-full bg-[#D3FD50] transition-transform duration-300 group-hover:-rotate-[135deg] lg:w-12" />
          </button>
        </div>

        {/* Menu Links */}
        <div className="menu-list">
          {navLinks.map((item, index) => (
            <div
              key={item.title}
              className={`menu-item link relative overflow-hidden border-t border-white ${
                index === navLinks.length - 1 ? "border-b" : ""
              }`}
            >
              {item.path === "#" ? (
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    closeMenu();
                  }}
                  className="menu-title block"
                >
                  {item.title}
                </a>
              ) : (
                <Link
                  to={item.path}
                  onClick={closeMenu}
                  className="menu-title block"
                >
                  {item.title}
                </Link>
              )}

              {/* Hover Marquee */}
              <div className="moveLink pointer-events-none absolute inset-0 flex items-center overflow-hidden bg-[#D3FD50] text-black">
                {[1, 2].map((group) => (
                  <div key={group} className="moveX flex shrink-0 items-center">
                    {[1, 2].map((i) => (
                      <React.Fragment key={i}>
                        <h2 className="menu-marquee-text">Pour Tout Voir</h2>

                        <img
                          src={images[(i + group - 2) % 2]}
                          alt=""
                          className="menu-marquee-image"
                        />
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
