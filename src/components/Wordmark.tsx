import { cn } from "@/lib/utils";

type WordmarkProps = {
  className?: string;
};

// MY ● YS — 中央のOが真珠。文字は等間隔、真珠は球体。
const Wordmark = ({ className }: WordmarkProps) => (
  <span
    role="img"
    aria-label="MYOYS"
    className={cn(
      "inline-flex items-center gap-[0.34em] font-semibold leading-none",
      className,
    )}
  >
    <span>M</span>
    <span>Y</span>
    <span
      aria-hidden
      className="block w-[0.6em] h-[0.6em] rounded-full"
      style={{
        background:
          "radial-gradient(circle at 35% 30%, #ffffff 0%, #e6e6e6 45%, #8f8f8f 100%)",
        boxShadow: "0 0 8px rgba(255,255,255,0.35)",
      }}
    />
    <span>Y</span>
    <span>S</span>
  </span>
);

export default Wordmark;
