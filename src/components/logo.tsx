import { cn } from "@/lib/utils";

/** The three rising bars of the InfiniCity mark, in the same white as the wordmark. */
export function LogoMark({ className }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("shrink-0", className)}>
      <rect x="2" y="11.2" width="5.6" height="10.8" rx="1.2" fill="var(--color-fg)" />
      <rect x="9.2" y="7.4" width="5.6" height="14.6" rx="1.2" fill="var(--color-fg)" />
      <rect x="16.4" y="2" width="5.6" height="20" rx="1.2" fill="var(--color-fg)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-7 w-7" />
      <span className="font-serif text-[1.0625rem] leading-none font-bold tracking-[-0.01em] whitespace-nowrap text-fg">
        InfiniCity<span className="font-normal text-orange"> Labs</span>
      </span>
    </span>
  );
}
