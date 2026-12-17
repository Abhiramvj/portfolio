import { motion, useReducedMotion, useSpring } from "motion/react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";

const tilt = { stiffness: 90, damping: 18 };

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, tilt);
  const rotateY = useSpring(0, tilt);

  function followPointer(event) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 10);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 16);
  }

  return (
    <section id="home"
      className="relative min-h-screen overflow-hidden"
      onPointerMove={followPointer}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      <ParallaxBackground />
      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col gap-6 pb-8 c-space md:flex-row md:gap-0">
        <HeroText />
        <motion.img
          src="/assets/abhiramavatar.png"
          alt="Illustration of Abhiram with his laptop"
          width={1197}
          height={1315}
          draggable={false}
          className="pointer-events-none my-auto max-h-[45svh] w-4/5 self-center object-contain drop-shadow-2xl md:mt-24 md:max-h-[74svh] md:w-1/2"
          style={reduceMotion ? {} : { transformPerspective: 900, rotateX, rotateY }}
          animate={{ y: reduceMotion ? 0 : [0, -12, 0] }}
          transition={{ duration: reduceMotion ? 0 : 5, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
};

export default Hero;
