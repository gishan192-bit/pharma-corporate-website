import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionLabel } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { therapies } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/therapy-segments")({
  head: () => pageHead("Therapy Segments", "Kaaya Labs operates in orthopaedics, gynaecology and CNS / neuro, with paediatrics, respiratory and cardio / diabetic segments upcoming."),
  component: Therapies,
});

function Grid({ items, upcoming }: { items: typeof therapies.current; upcoming?: boolean }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {items.map((t, i) => (
        <Reveal key={t.name} delay={i * 100} className="group h-full rounded-2xl border border-border bg-background p-8 transition-shadow hover:shadow-lg">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-secondary">
            <img src={t.icon} alt="" className="size-14 object-contain" loading="lazy" />
          </div>
          {upcoming && <span className="mt-6 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">Upcoming</span>}
          <h3 className="mt-6 text-2xl font-semibold text-primary">{t.name}</h3>
          <p className="mt-3 text-muted-foreground">{t.note}</p>
        </Reveal>
      ))}
    </div>
  );
}

function Therapies() {
  return (
    <>
      <PageHero eyebrow="Therapy Segments" title="Focused therapeutic expertise.">
        Our current portfolio and the segments we are expanding into next.
      </PageHero>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionLabel>Current</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary">Where we operate today</h2>
        </Reveal>
        <Grid items={therapies.current} />
      </section>
      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <SectionLabel>Upcoming</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold text-primary">Segments on the horizon</h2>
          </Reveal>
          <Grid items={therapies.upcoming} upcoming />
        </div>
      </section>
    </>
  );
}
