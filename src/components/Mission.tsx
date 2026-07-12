import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const MISSION_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4";

const PARAGRAPH_1 =
  "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having.";

const PARAGRAPH_2 =
  "A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.";

const HIGHLIGHTED = new Set(["curiosity", "meets", "clarity"]);

const isHighlighted = (word: string) =>
  HIGHLIGHTED.has(word.replace(/[^a-zA-Z]/g, "").toLowerCase());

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
      className="inline-block mr-[0.25em]"
    >
      {word}
    </motion.span>
  );
};

type RevealParagraphProps = {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
  className: string;
  highlight?: boolean;
};

const RevealParagraph = ({
  text,
  progress,
  range,
  className,
  highlight = false,
}: RevealParagraphProps) => {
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
          highlighted={highlight && isHighlighted(word)}
        />
      ))}
    </p>
  );
};

const Mission = () => {
  const textRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section className="pt-0 pb-32 md:pb-44 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <video
          className="w-full max-w-[800px] aspect-square object-cover"
          src={MISSION_VIDEO}
          autoPlay
          loop
          muted
          playsInline
        />

        <div ref={textRef} className="text-center mt-4">
          <RevealParagraph
            text={PARAGRAPH_1}
            progress={scrollYProgress}
            range={[0, 0.6]}
            highlight
            className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-snug"
          />
          <RevealParagraph
            text={PARAGRAPH_2}
            progress={scrollYProgress}
            range={[0.6, 1]}
            className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-snug"
          />
        </div>
      </div>
    </section>
  );
};

export default Mission;
