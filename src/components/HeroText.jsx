import { motion, useReducedMotion } from "motion/react";

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const HeroText = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mt-24 text-center text-white drop-shadow-[0_2px_8px_#030412] md:mt-[18vh] md:w-1/2 md:text-left"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
    >
      <motion.p
        variants={reveal}
        className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200 sm:text-sm"
      >
        <span aria-hidden="true" className="text-orange-300">&lt;/&gt; </span>
        Full-stack developer
      </motion.p>
      <motion.h1
        variants={reveal}
        className="mt-4 text-[clamp(3rem,14vw,5rem)] font-extrabold leading-[0.98] tracking-tight md:text-[clamp(4rem,7.5vw,7rem)]"
      >
        Hi, I’m <br />
        <span className="text-cyan-200">Abhiram</span>
        <span className="text-orange-300">.</span>
      </motion.h1>
      <motion.p
        variants={reveal}
        className="mx-auto mt-5 max-w-[34ch] text-base leading-relaxed text-pretty md:mx-0 lg:text-xl"
      >
        I'm a full-stack developer who builds scalable, production-grade
        web applications
      </motion.p>
    </motion.div>
  );
};

export default HeroText;
