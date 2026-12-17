import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { company } from "@/lib/site-content";
import { enquirySchema } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Contact Kaaya Labs LLP, Mulund (West), Mumbai. Phone +91 87792 15151, email kaayalabs@gmail.com."),
  component: Contact,
});

function Contact() {
  const send = useServerFn(submitEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (r) => {
      if (r.ok) setDone(true);
      else toast.error("Sorry, your message could not be sent. Please call or email us.");
    },
    onError: () => toast.error("Sorry, your message could not be sent. Please call or email us."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "");
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const details = [
    { icon: MapPin, label: "Office", value: company.addressLines.join(", ") },
    { icon: Phone, label: "Phone", value: company.phone, href: company.phoneHref },
    { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  ];

  return (
    <>
      <PageHero eyebrow="Contact Us" title="We’d like to hear from you.">
        For business enquiries, partnerships or product information, write to us or visit our Mumbai office.
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="text-2xl font-semibold text-primary">{company.name}</h2>
          <ul className="mt-8 space-y-7">
            {details.map((d) => (
              <li key={d.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <d.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="mt-1 block break-words text-foreground hover:text-primary">{d.value}</a>
                  ) : (
                    <p className="mt-1 text-foreground">{d.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-muted-foreground">GSTIN: {company.gstin}</p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Kaaya Labs office location"
              src="https://www.google.com/maps?q=Runwal+Commercial+Complex,+LBS+Road,+Mulund+West,+Mumbai+400080&output=embed"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={100} className="rounded-2xl border border-border bg-background p-8 shadow-sm md:p-10">
          {done ? (
            <div className="py-12 text-center">
              <h2 className="text-2xl font-semibold text-primary">Thank you for your enquiry.</h2>
              <p className="mt-3 text-muted-foreground">Your message has been received by our team.</p>
              <button type="button" onClick={() => setDone(false)} className="mt-8 text-sm font-medium text-accent">Send another message</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <h2 className="text-2xl font-semibold text-primary">Send an enquiry</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Full name *" error={errors["name"]} />
                <Field id="email" label="Email *" type="email" error={errors["email"]} />
                <Field id="phone" label="Phone" type="tel" error={errors["phone"]} />
                <Field id="organisation" label="Organisation" error={errors["organisation"]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea id="message" name="message" rows={5} maxLength={2000} aria-invalid={!!errors["message"]} />
                {errors["message"] && <p className="text-sm text-destructive">{errors["message"]}</p>}
              </div>
              <input type="text" name="trap" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
              >
                {mutation.isPending ? "Sending…" : "Send enquiry"}
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </>
  );
}

function Field({ id, label, type = "text", error }: { id: string; label: string; type?: string; error?: string | undefined }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} type={type} maxLength={255} aria-invalid={!!error} />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
