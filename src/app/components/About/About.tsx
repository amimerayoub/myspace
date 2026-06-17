import { Badge } from "../ui/Badge";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

const badges = [
  "React",
  "Next.js",
  "AI Engineering",
  "Cybersecurity",
  "Mobile Development",
];

export function About() {
  return (
    <section id="about" className="section-shell py-28 md:py-40">
      <SectionHeader title="About Me" />
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <GlassCard className="flex aspect-[4/5] items-center justify-center p-6">
          <div className="flex h-full w-full items-center justify-center rounded-[1.5rem] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)]">
            <span className="text-xs uppercase tracking-[0.34em] text-[#B0B0B0]">Photo Placeholder</span>
          </div>
        </GlassCard>
        <div>
          <p className="text-2xl leading-[1.55] text-[#FFFFFF] md:text-3xl md:leading-[1.5]">
            I am a multidisciplinary software engineer passionate about building intelligent digital products.
          </p>
          <div className="mt-8 space-y-6 text-base leading-8 text-[#B0B0B0] md:text-lg md:leading-9">
            <p>
              My expertise spans full stack development, artificial intelligence, cybersecurity research,
              mobile development and interactive software engineering.
            </p>
            <p>
              I focus on transforming complex ideas into scalable real world systems while combining
              technical precision with creative execution.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
