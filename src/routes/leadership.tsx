import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { leaders } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/leadership")({
  head: () => pageHead("Founders & Leadership", "Meet the founders and leadership team of Kaaya Labs LLP."),
  component: Leadership,
});

function Leadership() {
  return (
    <>
      <PageHero eyebrow="Founders & Leadership" title="The people behind Kaaya Labs.">
        Experience across business, finance and the pharmaceutical industry, united by one mission.
      </PageHero>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {leaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 120}>
              <article>
                <div className="overflow-hidden rounded-2xl bg-secondary">
                  <img src={l.photo} alt={`${l.name}, ${l.role}`} className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]" loading={i === 0 ? "eager" : "lazy"} />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{l.role}</p>
                <h2 className="mt-2 text-2xl font-semibold text-primary">{l.name}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{l.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
