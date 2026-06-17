const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] backdrop-blur-2xl">
      <nav className="section-shell flex h-20 items-center justify-between">
        <a href="#home" className="text-sm font-bold tracking-[0.42em] text-[#FFFFFF]">
          AMIMER
        </a>
        <div className="flex items-center gap-5 text-[0.7rem] uppercase tracking-[0.24em] text-[#B0B0B0] md:gap-10 md:text-xs">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-[#B0B0B0]">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
