import Logo from "@/components/Logo";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 md:px-28 py-5">
      <nav className="flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Logo />
          <span className="font-semibold text-base tracking-[4px]">MYOYS</span>
        </a>
        <span className="text-muted-foreground text-xs tracking-[3px]">
          MMXXVI
        </span>
      </nav>
    </header>
  );
};

export default Navbar;
