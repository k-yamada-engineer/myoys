import Wordmark from "@/components/Wordmark";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 md:px-28 py-5">
      <nav className="flex items-center justify-between">
        <a href="#" aria-label="MYOYS">
          <Wordmark className="text-base" />
        </a>
        <span className="text-muted-foreground text-xs tracking-[3px]">
          MMXXVI
        </span>
      </nav>
    </header>
  );
};

export default Navbar;
