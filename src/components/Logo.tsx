import { cn } from "@/lib/utils";

type LogoProps = {
  outerClassName?: string;
  innerClassName?: string;
};

const Logo = ({ outerClassName, innerClassName }: LogoProps) => (
  <span
    className={cn(
      "flex w-7 h-7 items-center justify-center rounded-full border-2 border-foreground/60",
      outerClassName,
    )}
  >
    <span
      className={cn(
        "block w-3 h-3 rounded-full border border-foreground/60",
        innerClassName,
      )}
    />
  </span>
);

export default Logo;
