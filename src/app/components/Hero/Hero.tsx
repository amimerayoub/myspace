const roles = [
  "Full Stack Developer",
  "AI Engineer",
  "Security Researcher",
  "Creative Developer",
  "Software Engineer",
];

export function Hero() {
  return (
    <section id="home" className="section-shell flex min-h-screen items-center justify-center px-0 pt-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="mb-8 text-xs uppercase tracking-[0.48em] text-[#B5B5B5] md:text-sm">
          Premium Digital Systems
        </p>
        <h1 className="max-w-full text-5xl font-black uppercase leading-[0.9] tracking-[0.12em] text-[#FFFFFF] sm:text-7xl md:text-8xl md:tracking-[0.16em] lg:text-9xl">
          Amimer Ayoub
        </h1>
        <div className="mt-10 flex flex-col items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#FFFFFF] md:text-sm">
          {roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-lg leading-8 text-[#B5B5B5] md:text-xl md:leading-9">
          Building intelligent digital systems beyond imagination.
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <a
            href="#projects"
            className="glass-panel rounded-lg px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#FFFFFF]"
          >
            View Projects
          </a>
          <a
            href="#about"
            className="glass-panel rounded-lg px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#FFFFFF]"
          >
            About Me
          </a>
        </div>
      </div>
    </section>
  );
}
