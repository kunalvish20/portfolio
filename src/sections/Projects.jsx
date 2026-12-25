import { useState } from "react";
import Project from "../components/features/Project";
import { myProjects } from "../constants";
import { useMotionValue, useSpring } from "motion/react";
import * as motion from "motion/react-m";

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });
  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };
  const [preview, setPreview] = useState(null);
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      onMouseMove={handleMouseMove}
      className="relative c-space section-spacing"
    >
      <h2 id="work-heading" className="text-heading">My Projects</h2>
      <p className="mt-4 max-w-3xl subtext">
        Shopify stores, SaaS products, and business websites, designed for easy browsing and more enquiries and sales.
      </p>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full" />
      {myProjects.map((project) => (
        <Project key={project.id} {...project} setPreview={setPreview} />
      ))}
      <div className="flex flex-col items-start justify-between gap-6 pt-12 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-2xl font-semibold">Have a similar project in mind?</h3>
          <p className="mt-2 text-sm text-neutral-400">
            Share your goals and get help with your Shopify store, website, or web app.
          </p>
        </div>
        <a
          href="#contact"
          className="shrink-0 rounded-md bg-radial from-lavender to-royal px-8 py-3 text-lg hover-animation"
        >
          Start a project
        </a>
      </div>
      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          alt=""
          style={{ x: springX, y: springY }}
        />
      )}
    </section>
  );
};

export default Projects;
