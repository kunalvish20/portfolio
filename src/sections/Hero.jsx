import { lazy, Suspense, useEffect, useState } from "react";
import * as motion from "motion/react-m";
import HeroText from "../components/HeroText";

const HeroScene = lazy(() => import("./HeroScene"));

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/kunalvish20/",
    icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/kunal-vishwakarma-aa5056366/",
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "Twitter",
    url: "https://x.com/kunalvish20?s=21",
    icon: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
  },
  {
    name: "CodePen",
    url: "https://codepen.io/kunal20",
    icon: "M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm6.928 6.62l-6-3.75a1 1 0 00-1.06 0l-6 3.75A1 1 0 005 9.5v5a1 1 0 00.468.88l6 3.75a1 1 0 001.064 0l6-3.75A1 1 0 0019 14.5v-5a1 1 0 00-.072-.88zM12 13.732L9.197 12 12 10.268 14.803 12 12 13.732zm1-5.197L15.803 10 13 11.732V8.535zm-2 0v3.197L8.197 10 11 8.535zM7 11.268l2.803 1.732L7 14.732v-3.464zm10 3.464l-2.803-1.732L17 11.268v3.464z",
  },
];

// Hero Component
const Hero = () => {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    // Decorative, so it waits until the page itself is loaded and responsive.
    let timer;
    const schedule = () => {
      timer = window.setTimeout(() => setShowScene(true), 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
    };
  }, []);



  return (
    <section id="home" className="relative left-1/2 flex w-screen -translate-x-1/2 items-center justify-center min-h-screen overflow-hidden">
      {/* Fast visual fallback while the 3D scene loads */}
      <div
        className="absolute inset-0 w-full h-full -z-10"
        style={{ background: "radial-gradient(circle at 50% 45%, #142174 0%, #030412 55%)" }}
      ></div>
      
      {/* 3D Background */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden m-0 p-0">
        <Suspense fallback={null}>
          {showScene && <HeroScene />}
        </Suspense>
      </div>

      {/* Smooth Transition Gradient to About Section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 md:h-64 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a1628]/30 to-[#030412]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1725D1]/5 to-transparent"></div>
      </div>

      {/* Foreground Text */}
      <div className="absolute inset-0 z-10 w-full flex flex-col items-center justify-center translate-y-8">
        <div className="w-full max-w-4xl min-w-0 flex flex-col items-center text-center px-4">
          <HeroText />
        </div>

        <div
          className="absolute bottom-16 inset-x-0 grid grid-cols-2 justify-items-center gap-x-2 gap-y-2 px-4 md:bottom-8 md:flex md:justify-center md:gap-8"
          data-hero-enter
          style={{ "--hero-delay": "0.35s" }}
        >
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              {link.icon && (
                <svg
                  className="w-5 h-5 fill-current transition-transform duration-300 group-hover:scale-110"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d={link.icon} />
                </svg>
              )}
              <span className="text-sm md:text-base">{link.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
