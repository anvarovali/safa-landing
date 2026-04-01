import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { cn } from "@/lib/utils";

interface CheckItemProps {
  children: React.ReactNode;
  className?: string;
}

export default function CheckItem({ children, className }: CheckItemProps) {
  return (
    <li className={cn("flex items-start gap-3", className)}>
      <CheckCircle
        weight="fill"
        className="w-5 h-5 text-[var(--check-green)] mt-0.5 shrink-0"
      />
      <span className="text-[var(--text-secondary)]">{children}</span>
    </li>
  );
}
