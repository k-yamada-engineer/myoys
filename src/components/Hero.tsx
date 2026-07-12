import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import WaitlistForm from "@/components/WaitlistForm";
import Wordmark from "@/components/Wordmark";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-28 md:pt-32">
        <motion.div {...fadeUp(0)} className="mb-10 text-muted-foreground">
          <Wordmark className="text-sm md:text-base" />
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px]"
        >
          Not <span className="font-serif italic font-normal">open,</span> yet.
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="font-serif italic text-lg md:text-xl mt-8 text-muted-foreground"
        >
          the world is my oyster.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="mt-14 w-full max-w-lg">
          <WaitlistForm source="hero" />
        </motion.div>

        <motion.p
          {...fadeUp(0.4)}
          className="text-muted-foreground/70 text-xs tracking-[2px] mt-6"
        >
          One notice. Nothing else.
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
