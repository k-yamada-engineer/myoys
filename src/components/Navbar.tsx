import { Instagram, Linkedin, Twitter } from "lucide-react";
import Logo from "@/components/Logo";

const NAV_LINKS = ["Home", "How It Works", "Philosophy", "Use Cases"];

const SOCIALS = [
  { icon: Instagram, label: "Instagram" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "Twitter" },
];

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 md:px-28 py-4">
      <nav className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-8 md:gap-12">
          <a href="#" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-bold text-lg tracking-tight">Mindloop</span>
          </a>

          <ul className="hidden lg:flex items-center gap-3 text-sm">
            {NAV_LINKS.map((link, i) => (
              <li key={link} className="flex items-center gap-3">
                {i > 0 && <span className="text-muted-foreground/50">•</span>}
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-foreground transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
