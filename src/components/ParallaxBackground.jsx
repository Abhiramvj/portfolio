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
            className="w-full h-full object-cover object-center"
          >
            {/* Optimized compressed local video fallback (19MB, fast & smooth) */}
            <source src="/assets/videos/wormhole-1080p.mp4" type="video/mp4" />
            <source src="/assets/videos/wormhole.mp4" type="video/mp4" />
            {/* Google Drive Direct Stream link */}
            <source
              src="https://drive.google.com/uc?export=download&id=1en-wZistzsGg0Mi3TKJ0dQFPZjgcCzN0"
              type="video/mp4"
            />
            <source src="/assets/videos/wormhole.mov" type="video/quicktime" />
          </video>
        </motion.div>

        {/* Soft atmospheric gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/50 -z-40 pointer-events-none" />
      </div>
    </section>
  );
};

export default ParallaxBackground;
