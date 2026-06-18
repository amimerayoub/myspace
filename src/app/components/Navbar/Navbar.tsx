const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] backdrop-blur-[20px]">
      <nav className="section-shell flex h-18 items-center justify-between gap-6">
        <a href="#home" className="text-sm font-bold tracking-[0.36em] text-[#FFFFFF]">
          AMIMER
        </a>
        <div className="flex items-center gap-4 text-[0.64rem] uppercase tracking-[0.18em] text-[#B5B5B5] sm:gap-5 md:gap-10 md:text-xs md:tracking-[0.24em]">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-[#B5B5B5]">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
