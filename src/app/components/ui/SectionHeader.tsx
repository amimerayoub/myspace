type SectionHeaderProps = {
  title: string;
};

export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="mb-14 text-center md:mb-20">
      <p className="section-title text-sm font-semibold uppercase md:text-base">{title}</p>
    </div>
  );
}
