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
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full" />
      {myProjects.map((project) => (
        <Project key={project.id} {...project} setPreview={setPreview} />
      ))}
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
