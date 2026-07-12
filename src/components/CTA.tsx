import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Hls from "hls.js";
import { fadeUp } from "@/lib/motion";
import Logo from "@/components/Logo";
import WaitlistForm from "@/components/WaitlistForm";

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
      <div className="absolute inset-0 bg-background/60 z-[1]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div {...fadeUp(0)} className="mb-10">
          <Logo
            outerClassName="w-10 h-10 border-foreground/70"
            innerClassName="w-3 h-3 shadow-[0_0_10px_rgba(255,255,255,0.45)]"
          />
        </motion.div>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-1px]"
        >
          Be there when it{" "}
          <span className="font-serif italic font-normal">opens.</span>
        </motion.h2>

        <motion.div
          {...fadeUp(0.2)}
          className="mt-12 w-full max-w-lg flex justify-center"
        >
          <WaitlistForm source="cta" />
        </motion.div>

        <motion.p
          {...fadeUp(0.3)}
          className="text-muted-foreground text-xs tracking-[4px] mt-12"
        >
          DROP 001 — MMXXVI
        </motion.p>
      </div>
    </section>
  );
};

export default CTA;
