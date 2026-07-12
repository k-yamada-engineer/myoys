import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

// Say little. Two lines.
const LINE_1 = "A pearl begins as a wound.";
const LINE_1_HIGHLIGHT = new Set(["pearl"]);
const LINE_2 = "In an optimized world, become human again.";
const LINE_2_HIGHLIGHT = new Set(["human"]);

type WordProps = {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlighted: boolean;
};

const Word = ({ word, progress, range, highlighted }: WordProps) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span
      style={{
        opacity,
        color: highlighted
          ? "hsl(var(--foreground))"
          : "hsl(var(--hero-subtitle))",
      }}
      className={
        highlighted
          ? "inline-block mr-[0.28em] font-serif italic font-normal"
          : "inline-block mr-[0.28em]"
      }
    >
      {word}
    </motion.span>
  );
};

type RevealLineProps = {
  text: string;
  highlightSet: Set<string>;
  progress: MotionValue<number>;
  range: [number, number];
  className: string;
};

const RevealLine = ({
  text,
  highlightSet,
  progress,
  range,
  className,
}: RevealLineProps) => {
  const words = text.split(" ");
  const [start, end] = range;
  const step = (end - start) / words.length;
  return (
    <p className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          progress={progress}
          range={[start + i * step, start + (i + 1) * step]}
          highlighted={highlightSet.has(word.replace(/[^a-zA-Z]/g, "").toLowerCase())}
        />
      ))}
    </p>
  );
};

const Manifesto = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section className="py-40 md:py-60 px-6">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <RevealLine
          text={LINE_1}
          highlightSet={LINE_1_HIGHLIGHT}
          progress={scrollYProgress}
          range={[0, 0.5]}
          className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-[-1px] leading-snug"
        />
        <div className="flex justify-center my-20 md:my-28">
          <span className="block w-2 h-2 rounded-full bg-foreground/70 shadow-[0_0_10px_rgba(255,255,255,0.4)]" />
        </div>
        <RevealLine
          text={LINE_2}
          highlightSet={LINE_2_HIGHLIGHT}
          progress={scrollYProgress}
          range={[0.5, 1]}
          className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-[-1px] leading-snug"
        />
      </div>
    </section>
  );
};

export default Manifesto;
