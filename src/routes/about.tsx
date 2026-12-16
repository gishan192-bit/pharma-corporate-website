import { createFileRoute, Link } from "@tanstack/react-router";
import capsules from "@/assets/capsules.jpg.asset.json";
import { PageHero, SectionLabel } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { company } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Kaaya Labs LLP is a new-age pharmaceutical company committed to high-quality, affordable and accessible therapeutics."),
  component: About,
});

const model = [
  { title: "Portfolio", text: "From essential medicines to wellness products designed for a healthy lifestyle." },
  { title: "Manufacturing", text: "Products made by accredited manufacturing partners adhering to global safety and quality standards." },
  { title: "Therapeutic focus", text: "Present in orthopaedics, gynaecology and CNS / neuro, with paediatrics, respiratory and cardio / diabetic segments upcoming." },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A new-age pharmaceutical company.">
        Committed to transforming healthcare and setting new standards in product excellence and customer trust.
      </PageHero>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
        <Reveal>
          <SectionLabel>Our story</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary md:text-4xl">Quality you can trust, at a price within reach.</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Kaaya Labs LLP is committed to transforming healthcare. We aim to set new standards in product excellence and customer trust by offering high-quality, affordable and accessible therapeutics.</p>
            <p>Our portfolio spans essential medicines to wellness products, designed to support a healthy lifestyle.</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <img src="/images/capsules.jpg" alt="Pharmaceutical capsules and tablets" className="aspect-[4/3] w-full rounded-2xl object-cover" width={1472} height={1104} />
        </Reveal>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <SectionLabel>Business model</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-primary md:text-4xl">How we bring therapeutics to market</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {model.map((m, i) => (
              <Reveal key={m.title} delay={i * 100} className="h-full rounded-xl border border-border bg-background p-8">
                <span className="block h-1 w-10 rounded-full bg-gradient-brand" />
                <h3 className="mt-6 text-xl font-semibold text-primary">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="h-full rounded-2xl bg-primary p-10 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-70">Our Mission</p>
            <p className="mt-6 font-display text-3xl font-semibold md:text-4xl">“{company.tagline}”</p>
          </Reveal>
          <Reveal delay={100} className="h-full rounded-2xl border border-border p-10">
            <SectionLabel>Our Vision</SectionLabel>
            <p className="mt-6 text-xl leading-relaxed text-foreground">
              Healthcare that is simple, effective and centred around real human needs — and we are here to make that vision a reality.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-16 text-center">
          <Link to="/leadership" className="text-sm font-medium text-primary hover:text-accent">Meet our leadership →</Link>
        </Reveal>
      </section>
    </>
  );
}
