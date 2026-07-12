import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

// 語らない。二行だけ。
const LINE_1 = ["貝は、", "傷から", "真珠を", "つくる。"];
const LINE_1_HIGHLIGHT = new Set([2]); // 真珠を
const LINE_2 = ["最適化された世界で、", "もう一度、", "人間になる。"];
const LINE_2_HIGHLIGHT = new Set([2]); // 人間になる。

type SegmentProps = {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlighted: boolean;
};

const Segment = ({ text, progress, range, highlighted }: SegmentProps) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span
      style={{
        opacity,
        color: highlighted
          ? "hsl(var(--foreground))"
          : "hsl(var(--hero-subtitle))",
      }}
      className="inline-block"
    >
      {text}
    </motion.span>
  );
};

type RevealLineProps = {
  segments: string[];
  highlightSet: Set<number>;
  progress: MotionValue<number>;
  range: [number, number];
  className: string;
};

const RevealLine = ({
  segments,
  highlightSet,
  progress,
  range,
  className,
}: RevealLineProps) => {
  const [start, end] = range;
  const step = (end - start) / segments.length;
  return (
    <p className={className}>
      {segments.map((seg, i) => (
        <Segment
          key={i}
          text={seg}
          progress={progress}
          range={[start + i * step, start + (i + 1) * step]}
          highlighted={highlightSet.has(i)}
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
          segments={LINE_1}
          highlightSet={LINE_1_HIGHLIGHT}
          progress={scrollYProgress}
          range={[0, 0.5]}
          className="font-serif-jp text-3xl md:text-5xl lg:text-6xl font-medium tracking-[2px] leading-relaxed"
        />
        <div className="flex justify-center my-20 md:my-28">
          <span className="block w-2 h-2 rounded-full bg-foreground/70" />
        </div>
        <RevealLine
          segments={LINE_2}
          highlightSet={LINE_2_HIGHLIGHT}
          progress={scrollYProgress}
          range={[0.5, 1]}
          className="font-serif-jp text-2xl md:text-4xl lg:text-5xl font-medium tracking-[2px] leading-relaxed"
        />
      </div>
    </section>
  );
};

export default Manifesto;
