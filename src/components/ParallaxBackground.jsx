import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const ParallaxBackground = () => {
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { damping: 50, stiffness: 100 });
  
  // Parallax subtle motion for the video background
  const backgroundY = useTransform(smoothScroll, [0, 0.5], ["0%", "15%"]);
  const scale = useTransform(smoothScroll, [0, 0.5], [1, 1.08]);

  useEffect(() => {
    // Ensure video plays on all browsers without being blocked by autoplay policies
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.log("Autoplay was prevented:", err);
      });
    }
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Wormhole Video Background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          y: backgroundY,
          scale: scale,
        }}
      >
        <video
          ref={videoRef}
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

      {/* Atmospheric gradient overlay to blend into the theme */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030412] via-transparent to-black/30 pointer-events-none" />
    </div>
  );
};

export default ParallaxBackground;
