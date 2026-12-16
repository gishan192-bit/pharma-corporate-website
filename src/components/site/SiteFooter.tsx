import { Link } from "@tanstack/react-router";
import logo from "@/assets/kaaya-logo.png.asset.json";
import { company } from "@/lib/site-content";
import { navItems } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-navy-deep-foreground">
      <div className="h-1 w-full bg-gradient-brand" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <div className="inline-block rounded-lg bg-background p-3">
            <img src="/images/kaaya-logo.jpg" alt="Kaaya Labs" className="h-12 w-auto" loading="lazy" />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed opacity-80">
            A new-age pharmaceutical company offering high-quality, affordable and accessible therapeutics.
          </p>
          <p className="mt-4 font-display text-sm font-semibold italic">“{company.tagline}”</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[...navItems, { to: "/contact", label: "Contact Us" } as const].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="opacity-80 transition-opacity hover:opacity-100">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60">Registered Office</h3>
          <address className="mt-5 space-y-1 text-sm not-italic opacity-80">
            {company.addressLines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </address>
          <p className="mt-4 text-sm">
            <a href={company.phoneHref} className="opacity-80 hover:opacity-100">{company.phone}</a>
          </p>
          <p className="text-sm">
            <a href={`mailto:${company.email}`} className="opacity-80 hover:opacity-100">{company.email}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-navy-deep-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs opacity-60 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>GSTIN: {company.gstin}</p>
        </div>
      </div>
    </footer>
  );
}
