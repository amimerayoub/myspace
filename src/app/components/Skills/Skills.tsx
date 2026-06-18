import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

const skillGroups = [
  {
    category: "Programming Languages",
    skills: ["C++", "C", "Java", "JavaScript"],
  },
  {
    category: "Web Development",
    skills: ["HTML", "CSS", "React", "Next.js"],
  },
  {
    category: "Artificial Intelligence",
    skills: ["Prompt Engineering", "AI Systems", "LLM Understanding"],
  },
  {
    category: "Cybersecurity",
    skills: ["Security Research", "Penetration Testing", "Network Security"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-shell py-28 md:py-40">
      <SectionHeader title="Skills" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <GlassCard key={group.category} className="p-8 md:p-9">
            <h2 className="min-h-16 text-lg font-semibold uppercase leading-7 tracking-[0.18em] text-[#FFFFFF]">
              {group.category}
            </h2>
            <div className="mt-10 space-y-5">
              {group.skills.map((skill) => (
                <p key={skill} className="border-b border-[rgba(255,255,255,0.12)] pb-4 text-sm uppercase tracking-[0.16em] text-[#B5B5B5] last:border-b-0 last:pb-0">
                  {skill}
                </p>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
