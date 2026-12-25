import { FlipWords } from "./ui/FlipWords";

const words = ["Secure", "Modern", "Scalable"];

const HeroText = () => (
  <div className="z-10 max-w-full text-center rounded-3xl bg-clip-text">
    <h1
      className="mb-6 text-3xl font-medium sm:text-4xl md:mb-0"
      data-hero-enter
      style={{ "--hero-delay": "0s" }}
    >
      Hi, I&apos;m Kunal Vishwakarma
    </h1>

    {/* Desktop View */}
    <div className="hidden flex-col items-center md:flex">
      <p
        className="text-5xl font-medium text-neutral-300"
        data-hero-enter
        style={{ "--hero-delay": "0.07s" }}
      >
        A Developer <br /> Dedicated to Crafting
      </p>
      <div data-hero-enter style={{ "--hero-delay": "0.14s" }}>
        <FlipWords words={words} className="font-black text-white text-8xl" />
      </div>
      <p
        className="text-4xl font-medium text-neutral-300"
        data-hero-enter
        style={{ "--hero-delay": "0.21s" }}
      >
        Web Solutions
      </p>
    </div>

    {/* Mobile View */}
    <div className="flex max-w-full flex-col items-center md:hidden">
      <p
        className="text-5xl font-black text-neutral-300"
        data-hero-enter
        style={{ "--hero-delay": "0.07s" }}
      >
        Building
      </p>
      <div data-hero-enter style={{ "--hero-delay": "0.14s" }}>
        <FlipWords words={words} className="font-bold text-white text-6xl sm:text-7xl" />
      </div>
      <p
        className="text-3xl font-black text-neutral-300 sm:text-4xl"
        data-hero-enter
        style={{ "--hero-delay": "0.21s" }}
      >
        Web Applications
      </p>
    </div>

    <p
      data-hero-enter
      style={{ "--hero-delay": "0.28s" }}
      className="mx-auto mt-6 max-w-[22rem] px-3 text-xs font-medium leading-relaxed tracking-wide text-blue-100/80 sm:text-sm md:max-w-none md:text-base"
    >
      Shopify &amp; full-stack developer based in India
    </p>
  </div>
);

export default HeroText;
