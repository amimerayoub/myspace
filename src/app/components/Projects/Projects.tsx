import { Badge } from "../ui/Badge";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

const projects = [
  {
    title: "AI Domains",
    description: "AI powered domain generation platform.",
    technologies: ["AI", "Next.js", "Full Stack"],
    status: "Concept Ready",
  },
  {
    title: "Memory Galaxy",
    description: "Interactive digital memory experience.",
    technologies: ["React", "Experience", "Design"],
    status: "Live System",
  },
  {
    title: "Mobile Application",
    description: "Mobile application designed for intelligent practical deployment.",
    technologies: ["Mobile", "UI", "Deployment"],
    status: "In Development",
  },
  {
    title: "C++ Game",
    description: "Game developed using C++ and published on GitHub.",
    technologies: ["C++", "Game", "GitHub"],
    status: "Published",
  },
];

export function Projects() {
  return (
    <section id="projects" className="section-shell py-28 md:py-40">
      <SectionHeader title="Projects" />
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project) => (
          <GlassCard key={project.title} className="min-h-[300px] p-8 md:p-10">
            <div className="flex h-full flex-col justify-between gap-12">
              <div>
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-2xl font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] md:text-3xl">
                    {project.title}
                  </h2>
                  <span className="w-fit shrink-0 rounded-lg border border-[rgba(255,255,255,0.12)] px-3 py-2 text-[0.62rem] uppercase tracking-[0.2em] text-[#B5B5B5]">
                    {project.status}
                  </span>
                </div>
                <p className="max-w-xl text-base leading-8 text-[#B5B5B5] md:text-lg">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((technology) => (
                  <Badge key={technology}>{technology}</Badge>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
