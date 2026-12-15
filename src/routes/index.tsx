import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero-lab.jpg.asset.json";
import manufacturing from "@/assets/manufacturing.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/PageHero";
import { company, partners, therapies } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Pharmaceutical Company in Mumbai",
      "Kaaya Labs LLP offers high-quality, affordable and accessible therapeutics across orthopaedics, gynaecology and CNS, made with accredited manufacturing partners.",
    ),
  component: Index,
});

const pillars = [
  { title: "High quality", text: "Products manufactured by accredited partners that follow global safety and quality standards." },
  { title: "Affordable", text: "Therapeutics priced to make effective treatment within reach." },
  { title: "Accessible", text: "A portfolio spanning essential medicines to wellness products for a healthy lifestyle." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-32 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-40">
          <div>
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.25em] text-accent">Kaaya Labs LLP</p>
            <h1 className="animate-fade-up mt-5 text-4xl font-semibold leading-[1.08] text-primary md:text-6xl [animation-delay:80ms]">
              Transforming healthcare with trusted therapeutics.
            </h1>
            <p className="animate-fade-up mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
              A new-age pharmaceutical company committed to setting new standards in product excellence and customer trust.
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap gap-4 [animation-delay:240ms]">
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                About Kaaya Labs <ArrowRight className="size-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center rounded-full border border-primary/20 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/5">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="animate-fade-up relative [animation-delay:200ms]">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-brand opacity-20 blur-2xl" />
            <img src={hero.url} alt="Scientist examining a vial in a modern pharmaceutical laboratory" className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" width={1792} height={1008} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionLabel>Who we are</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold text-primary md:text-4xl">Healthcare that is simple, effective and centred on people.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Kaaya Labs LLP sells high-quality, affordable and accessible therapeutics, with a portfolio that spans essential medicines to wellness products designed for a healthy lifestyle.</p>
            <p>We believe healthcare should be centred around real human needs — and we are here to make that vision a reality.</p>
            <p className="font-display text-xl font-semibold italic text-primary">“{company.tagline}”</p>
          </div>
        </Reveal>
        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="h-full bg-background p-8">
              <span className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-primary">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel>Business activities</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold text-primary md:text-4xl">Therapeutic segments</h2>
            </div>
            <Link to="/therapy-segments" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent">
              View all segments <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...therapies.current.map((t) => ({ ...t, status: "Current" })), ...therapies.upcoming.map((t) => ({ ...t, status: "Upcoming" }))].map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 80} className="flex items-center gap-5 rounded-xl border border-border bg-background p-6">
                <img src={t.icon} alt="" className="size-14 shrink-0 object-contain" loading="lazy" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{t.status}</p>
                  <h3 className="mt-1 text-lg font-semibold text-primary">{t.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
        <Reveal>
          <img src={manufacturing.url} alt="Tablet manufacturing line in a cleanroom" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" width={1792} height={1008} />
        </Reveal>
        <Reveal delay={100}>
          <SectionLabel>Manufacturing</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary md:text-4xl">Accredited partners. Global standards.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We partner with accredited manufacturers that adhere to global safety and quality standards, ensuring compliance, scalability and reliability.
          </p>
          <ul className="mt-8 space-y-3">
            {partners.map((p) => (
              <li key={p.name} className="flex items-center gap-3 text-foreground">
                <span className="size-1.5 shrink-0 rounded-full bg-accent" /> {p.name}
              </li>
            ))}
          </ul>
          <Link to="/manufacturing-partners" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent">
            Partners & accreditations <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>

      <section className="px-6 pb-24">
        <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
          <h2 className="text-3xl font-semibold md:text-4xl">Let’s work together.</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-80">For business enquiries, partnerships or product information, reach out to our team in Mumbai.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-primary transition-opacity hover:opacity-90">
            Contact Us <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
