import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

const SOLUTION_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4";

const FEATURES = [
  {
    title: "Curated Feed",
    description:
      "A signal-first feed that surfaces the essays and ideas worth your attention — no algorithmic noise, no infinite scroll traps.",
  },
  {
    title: "Writer Tools",
    description:
      "A focused editor, audience insights, and publishing workflows that let writers spend their energy on thinking, not tooling.",
  },
  {
    title: "Community",
    description:
      "Conversations attached to every piece. Readers and writers meet in the margins, not in a comment section shouting match.",
  },
  {
    title: "Distribution",
    description:
      "Email, web, and AI-answer visibility from a single publish. Your ideas travel to wherever your readers actually are.",
  },
];

const Solution = () => {
  return (
    <section className="py-32 md:py-44 px-6 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <motion.p
          {...fadeUp(0)}
          className="text-xs tracking-[3px] uppercase text-muted-foreground text-center mb-6"
        >
          Solution
        </motion.p>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-1px] text-center max-w-3xl mx-auto"
        >
          The platform for{" "}
          <span className="font-serif italic font-normal">meaningful</span>{" "}
          content
        </motion.h2>

        <motion.div {...fadeUp(0.2)} className="mt-16 mb-16">
          <video
            className="w-full rounded-2xl aspect-[3/1] object-cover"
            src={SOLUTION_VIDEO}
            autoPlay
            loop
            muted
            playsInline
          />
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {FEATURES.map((feature, i) => (
            <motion.div key={feature.title} {...fadeUp(0.15 + i * 0.1)}>
              <h3 className="font-semibold text-base mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
