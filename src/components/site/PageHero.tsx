import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-soft">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-32 md:pb-24 md:pt-40">
        <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
        <h1 className="animate-fade-up mt-4 max-w-3xl text-4xl font-semibold text-primary md:text-6xl [animation-delay:80ms]">
          {title}
        </h1>
        {children && (
          <div className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            {children}
          </div>
        )}
      </div>
      <div className="h-1 w-full bg-gradient-brand opacity-70" />
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{children}</p>;
}
