import { cn } from "@/lib/utils";

type LogoProps = {
  outerClassName?: string;
  innerClassName?: string;
};

// O = 真珠。殻の中に一粒。
const Logo = ({ outerClassName, innerClassName }: LogoProps) => (
  <span
    className={cn(
      "flex w-7 h-7 items-center justify-center rounded-full border border-foreground/50",
      outerClassName,
    )}
  >
    <span
      className={cn("block w-2 h-2 rounded-full bg-foreground/90", innerClassName)}
    />
  </span>
);

export default Logo;
