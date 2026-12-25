import { twMerge } from "tailwind-merge";
import { useEffect, useRef } from "react";

function hexToRgb(hex) {
  hex = hex.replace("#", "");

  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  const hexInt = parseInt(hex, 16);
  const red = (hexInt >> 16) & 255;
  const green = (hexInt >> 8) & 255;
  const blue = hexInt & 255;
  return [red, green, blue];
}

const remapValue = (value, start1, end1, start2, end2) => {
  const remapped = ((value - start1) * (end2 - start2)) / (end1 - start1) + start2;
  return remapped > 0 ? remapped : 0;
};

export const Particles = ({
  className = "",
  quantity = 100,
  staticity = 50,
  ease = 50,
  size = 0.4,
  color = "#ffffff",
  vx = 0,
  vy = 0,
  ...props
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = hexToRgb(color).join(", ");
    const mouse = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let circles = [];
    let frame = 0;

    const createCircle = () => ({
      x: Math.floor(Math.random() * width),
      y: Math.floor(Math.random() * height),
      translateX: 0,
      translateY: 0,
      size: Math.floor(Math.random() * 2) + size,
      alpha: 0,
      targetAlpha: parseFloat((Math.random() * 0.6 + 0.1).toFixed(1)),
      dx: (Math.random() - 0.5) * 0.1,
      dy: (Math.random() - 0.5) * 0.1,
      magnetism: 0.1 + Math.random() * 4,
    });

    const draw = (circle, alpha = circle.alpha) => {
      context.beginPath();
      context.arc(circle.x + circle.translateX, circle.y + circle.translateY, circle.size, 0, 2 * Math.PI);
      context.fillStyle = `rgba(${rgb}, ${alpha})`;
      context.fill();
    };

    const step = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < circles.length; i++) {
        const circle = circles[i];
        const left = circle.x + circle.translateX - circle.size;
        const top = circle.y + circle.translateY - circle.size;
        const right = width - circle.x - circle.translateX - circle.size;
        const bottom = height - circle.y - circle.translateY - circle.size;
        const edge = remapValue(Math.min(left, top, right, bottom), 0, 20, 0, 1);
        circle.alpha =
          edge > 1
            ? Math.min(circle.alpha + 0.02, circle.targetAlpha)
            : circle.targetAlpha * edge;
        circle.x += circle.dx + vx;
        circle.y += circle.dy + vy;
        circle.translateX += (mouse.x / (staticity / circle.magnetism) - circle.translateX) / ease;
        circle.translateY += (mouse.y / (staticity / circle.magnetism) - circle.translateY) / ease;
        draw(circle);

        if (
          circle.x < -circle.size ||
          circle.x > width + circle.size ||
          circle.y < -circle.size ||
          circle.y > height + circle.size
        ) {
          circles[i] = createCircle();
        }
      }
      frame = requestAnimationFrame(step);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.offsetWidth;
      height = container.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      circles = Array.from({ length: quantity }, createCircle);
      if (reducedMotion) circles.forEach((circle) => draw(circle, circle.targetAlpha));
    };

    const handleMouseMove = (event) => {
      if (!frame) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left - width / 2;
      const y = event.clientY - rect.top - height / 2;
      if (Math.abs(x) < width / 2 && Math.abs(y) < height / 2) {
        mouse.x = x;
        mouse.y = y;
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    // Animate only while the section is on screen.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = entry.isIntersecting && !reducedMotion ? requestAnimationFrame(step) : 0;
    });
    resizeObserver.observe(container);
    visibilityObserver.observe(container);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [quantity, staticity, ease, size, color, vx, vy]);

  return (
    <div
      className={twMerge("pointer-events-none", className)}
      ref={containerRef}
      aria-hidden="true"
      {...props}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
};
