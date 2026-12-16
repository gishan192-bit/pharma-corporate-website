import { createFileRoute } from "@tanstack/react-router";
import manufacturing from "@/assets/manufacturing.jpg.asset.json";
import { PageHero, SectionLabel } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { accreditations, partners } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/manufacturing-partners")({
  head: () => pageHead("Manufacturing Partners", "Kaaya Labs partners with accredited manufacturers adhering to global safety and quality standards, including WHO-GMP and PIC/S."),
  component: Partners,
});

function Partners() {
  return (
    <>
      <PageHero eyebrow="Manufacturing Partners" title="Built on accredited manufacturing.">
        We partner with accredited manufacturers adhering to global safety and quality standards, ensuring compliance, scalability and reliability.
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionLabel>Our partners</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary">Manufacturing partners</h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 100} className="flex h-full flex-col items-center justify-center gap-6 bg-background px-8 py-12">
              <img src={p.logo} alt={`${p.name} logo`} className="h-20 w-auto max-w-[260px] object-contain" loading="lazy" />
              <p className="text-center font-medium text-foreground">{p.name}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          <Reveal>
            <SectionLabel>Credentials</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold text-primary">Key accreditations</h2>
            <p className="mt-4 text-muted-foreground">Important accreditations held across our manufacturing partner network.</p>
            <ul className="mt-10 space-y-4">
              {accreditations.map((a) => (
                <li key={a.name} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-xl border border-border bg-background p-5">
                  <img src={a.logo} alt="" className="h-10 w-14 shrink-0 object-contain" loading="lazy" />
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold text-primary">
                      {a.name}
                      {a.note && <sup className="ml-0.5 text-accent">*</sup>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">* Accreditation under process (Swiss Garniers Group).</p>
          </Reveal>
          <Reveal delay={100}>
            <img src= "/images/manufacturing.jpg" alt="Pharmaceutical manufacturing line in a cleanroom" className="aspect-[4/5] w-full rounded-2xl object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
