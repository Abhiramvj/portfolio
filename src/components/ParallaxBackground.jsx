import { motion, useScroll, useSpring, useTransform } from "motion/react";

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { damping: 50, stiffness: 100 });
  
  // Parallax subtle motion for the background
  const backgroundY = useTransform(smoothScroll, [0, 0.5], ["0%", "10%"]);
  const scale = useTransform(smoothScroll, [0, 0.5], [1, 1.05]);

  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-screen overflow-hidden pointer-events-none z-0">
      {/* Full viewport edge-to-edge wormhole background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          y: backgroundY,
          scale: scale,
          backgroundImage: "url(/assets/wormhole.jpg)",
          backgroundPosition: "center center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Atmospheric gradient overlay to blend into the theme */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030412] via-transparent to-black/30 pointer-events-none" />
    </div>
  );
};

export default ParallaxBackground;
