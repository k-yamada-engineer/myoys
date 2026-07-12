import { cn } from "@/lib/utils";

type WordmarkProps = {
  className?: string;
};

// MY ● YS — 中央のOが真珠。
const Wordmark = ({ className }: WordmarkProps) => (
  <span
    className={cn(
      "inline-flex items-baseline font-semibold tracking-[0.42em]",
      className,
    )}
  >
    <span>MY</span>
    <span
      aria-hidden
      className="relative self-center mx-[0.1em] block w-[0.58em] h-[0.58em] rounded-full bg-foreground shadow-[0_0_10px_rgba(255,255,255,0.45)]"
    >
      <span className="absolute -inset-[0.18em] rounded-full border border-foreground/30" />
    </span>
    <span className="sr-only">O</span>
    <span>YS</span>
  </span>
);

export default Wordmark;
