import { cn } from "@/lib/utils";

interface SectionBadgeProps {
  children: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionBadge({ children, align = "left", className }: SectionBadgeProps) {
  return (
    <div className={cn(align === "center" && "flex justify-center", className)}>
      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--border-gold)] rounded-full px-3.5 py-1">
        {children}
      </span>
    </div>
  );
}
