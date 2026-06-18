type BadgeProps = {
  children: string;
};

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#B5B5B5] backdrop-blur-[20px]">
      {children}
    </span>
  );
}
