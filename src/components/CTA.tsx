import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Hls from "hls.js";
import { fadeUp } from "@/lib/motion";
import Logo from "@/components/Logo";

const HLS_URL =
  "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

const CTA = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(HLS_URL);
      hls.attachMedia(video);
      return () => hls.destroy();
    }

    // Safari plays HLS natively
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_URL;
    }
  }, []);

  return (
    <section className="relative py-32 md:py-44 px-6 border-t border-border/30 overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-background/45 z-[1]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div {...fadeUp(0)} className="mb-8">
          <Logo
            outerClassName="w-10 h-10 border-foreground/80"
            innerClassName="w-5 h-5 border-foreground/80"
          />
        </motion.div>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-5xl md:text-7xl font-medium tracking-[-2px]"
        >
          Start Your{" "}
          <span className="font-serif italic font-normal">Journey</span>
        </motion.h2>

        <motion.p
          {...fadeUp(0.2)}
          className="text-muted-foreground text-lg mt-6 max-w-md"
        >
          Whether you're here to read deeply or write boldly, Mindloop is where
          your journey begins.
        </motion.p>

        <motion.div
          {...fadeUp(0.3)}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-foreground text-background rounded-lg px-8 py-3.5 text-sm font-semibold"
          >
            Subscribe Now
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="liquid-glass rounded-lg px-8 py-3.5 text-sm font-semibold text-foreground"
          >
            Start Writing
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
