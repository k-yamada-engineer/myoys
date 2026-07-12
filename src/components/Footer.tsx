const FOOTER_LINKS = ["Privacy", "Terms", "Contact"];

const Footer = () => {
  return (
    <footer className="py-12 px-8 md:px-28">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © 2026 Mindloop. All rights reserved.
        </p>
        <nav className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-muted-foreground text-sm hover:text-foreground transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
