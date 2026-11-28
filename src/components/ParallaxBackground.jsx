import { motion, useScroll, useSpring, useTransform } from "motion/react";

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { damping: 50, stiffness: 100 });
  
  // Parallax subtle motion for the video background
  const backgroundY = useTransform(smoothScroll, [0, 0.5], ["0%", "15%"]);
  const scale = useTransform(smoothScroll, [0, 0.5], [1, 1.08]);

  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-y-hidden">
        {/* Wormhole Video Background */}
        <motion.div
          className="absolute inset-0 w-full h-screen -z-50 overflow-hidden"
          style={{
            y: backgroundY,
            scale: scale,
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
          >
            <source src="/assets/videos/wormhole-bg.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* Soft atmospheric gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/50 -z-40 pointer-events-none" />
      </div>
    </section>
  );
};

export default ParallaxBackground;
