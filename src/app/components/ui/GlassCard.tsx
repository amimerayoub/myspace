import type { HTMLAttributes, ReactNode } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function GlassCard({ children, className = "", ...props }: GlassCardProps) {
  return (
    <div
      className={`glass-panel rounded-[2rem] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.45)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
