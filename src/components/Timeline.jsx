import { useScroll, useTransform, useMotionValueEvent } from "motion/react";
import * as motion from "motion/react-m";
import { useRef } from "react";

const TimelineStep = ({ item, index, count, scrollYProgress }) => {
  const indicatorRef = useRef(null);
  const progress = useTransform(scrollYProgress, [index / count, (index + 1) / count], [0, 1]);
  const opacity = useTransform(progress, [0, 0.4], [0.4, 1]);
  const scale = useTransform(progress, [0, 0.6], [1, 1.1]);
  const boxShadow = useTransform(
    progress,
    [0, 1],
    [
      "0 0 0px rgba(23, 37, 209, 0), 0 0 0px rgba(59, 77, 240, 0)",
      "0 0 8px rgba(23, 37, 209, 0.5), 0 0 16px rgba(59, 77, 240, 0.3)",
    ]
  );

  // Pulse once each time the step is reached.
  useMotionValueEvent(progress, "change", (latest) => {
    if (latest >= 0.85 && progress.getPrevious() < 0.85) {
      indicatorRef.current?.classList.add("step-completed");
    }
  });

  return (
    <article className="flex justify-start pt-10 md:pt-40 md:gap-10">
      <div className="sticky z-40 flex flex-col items-center self-start max-w-xs md:flex-row top-40 lg:max-w-sm md:w-full">
        <motion.div
          ref={indicatorRef}
          onAnimationEnd={(e) => e.currentTarget.classList.remove("step-completed")}
          className="absolute flex items-center justify-center w-10 h-10 rounded-full -left-[15px] bg-midnight timeline-step-indicator"
          style={{ opacity, scale }}
        >
          <motion.div
            className="w-4 h-4 p-2 border-2 rounded-full bg-neutral-800 border-blue-500/60"
            style={{ boxShadow }}
          />
        </motion.div>
        <div className="flex-col hidden gap-2 text-xl font-bold md:flex md:pl-20 md:text-4xl text-neutral-300">
          <p>{item.date}</p>
          <h3 className="text-3xl text-neutral-400">{item.title}</h3>
          <p className="text-3xl text-neutral-500">{item.job}</p>
        </div>
      </div>

      <div className="relative w-full pl-20 pr-4 md:pl-4">
        <div className="block mb-4 text-2xl font-bold text-left text-neutral-300 md:hidden ">
          <p>{item.date}</p>
          <h3>{item.title}</h3>
          <p className="text-xl text-neutral-400">{item.job}</p>
        </div>
        <ul className="space-y-4">
          {item.contents.map(({ label, text }) => (
            <li className="font-normal text-neutral-400" key={label}>
              <strong className="block font-semibold text-neutral-200">{label}</strong>
              {text}
            </li>
          ))}
        </ul>
        <ul aria-label="Skills used" className="mt-6 flex flex-wrap gap-2 text-sand">
          {item.skills.map((skill) => (
            <li key={skill} className="rounded-md bg-neutral-800 px-2 py-1 text-xs">{skill}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export const Timeline = ({ data, intro }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });
  const lineOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const glowOpacity = useTransform(lineOpacity, [0, 1], [0, 0.3]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative c-space section-spacing -mt-20 md:-mt-25"
      ref={containerRef}
    >
      <style>
        {`
          .timeline-step-indicator {
            transition: box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .timeline-step-indicator.step-completed {
            animation: stepPulse 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          @keyframes stepPulse {
            0% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(23, 37, 209, 0.4);
            }
            50% {
              transform: scale(1.15);
              box-shadow: 0 0 0 8px rgba(23, 37, 209, 0);
            }
            100% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(23, 37, 209, 0);
            }
          }
          
          .timeline-glow-line {
            box-shadow: 0 0 12px rgba(23, 37, 209, 0.3),
                        0 0 24px rgba(59, 77, 240, 0.2),
                        0 0 36px rgba(23, 37, 209, 0.1);
            filter: blur(0.5px);
          }
          
          .timeline-glow-blur {
            filter: blur(8px);
            opacity: 0.4;
          }
        `}
      </style>
      <h2 id="experience-heading" className="text-heading">My Work Experience</h2>
      {intro && <p className="mt-4 max-w-3xl subtext">{intro}</p>}
      <div className="relative pb-20">
        {data.map((item, index) => (
          <TimelineStep
            key={item.job}
            item={item}
            index={index}
            count={data.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute left-1 inset-y-0 overflow-visible w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700/50 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          {/* scaleY instead of height keeps scrolling free of layout work */}
          <motion.div
            style={{ scaleY: scrollYProgress, opacity: lineOpacity }}
            className="timeline-glow-line absolute inset-0 origin-top w-[2px] bg-gradient-to-t from-blue-500/90 via-lavender/60 to-transparent from-[0%] via-[15%] rounded-full"
          />
          {/* Subtle glow layer */}
          <motion.div
            style={{ scaleY: scrollYProgress, opacity: glowOpacity }}
            className="timeline-glow-blur absolute inset-y-0 origin-top w-[4px] -left-1 bg-gradient-to-t from-blue-500/25 via-lavender/15 to-transparent rounded-full"
          />
        </div>
      </div>
    </section>
  );
};
