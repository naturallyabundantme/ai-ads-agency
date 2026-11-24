import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { fetchCalendarFreeSlots, submitCalendarBooking, getBrowserTimezone } from "../lib/booking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI ADS Agency — 14-Day Free Trial, Ads Live in 48hrs" },
      {
        name: "description",
        content:
          "AI ADS Agency launches your ad campaigns in 48 hours. Start with a 14-day free trial, then ongoing management from $100/wk. A service from Growth Monster.",
      },
      { property: "og:title", content: "AI ADS Agency — 14-Day Free Trial, Ads Live in 48hrs" },
      {
        property: "og:description",
        content:
          "Ads running in 48hrs. 14-day free trial, then from $100/wk ongoing management. Book your onboarding today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const LOGO =
  "https://vibe.filesafe.space/1778628802495096443/assets/ba3d255a-62e0-4760-9f9f-89e2010ccb09.webp";

function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={LOGO} alt="AI ADS Agency logo" className={className} loading="eager" />;
}

function CtaButton({ children, large = false }: { children: string; large?: boolean }) {
  return (
    <a
      href="#onboarding"
      className={
        large
          ? "inline-flex items-center justify-center rounded-full bg-primary px-10 py-5 text-lg font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-[1.03] hover:bg-lime-bright"
          : "inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground transition-colors hover:bg-lime-bright"
      }
    >
      {children}
    </a>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Logo className="h-11 w-auto" />
          <p className="hidden text-center text-sm font-semibold text-ink-soft md:block">
            14 Days Free, Ads Running In 48 Hours, $100/week Ongoing (No Obligation).
          </p>
          <CtaButton>Book Your Onboarding</CtaButton>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(60% 50% at 50% 0%, var(--accent) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-20 text-center md:pt-28">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-secondary px-4 py-1.5 text-sm font-semibold text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-primary" />A service offering from Growth
            Monster
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            You could have qualified leads in <span className="text-primary">48 hours.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            AI ADS Agency plans, launches, and manages your ad campaigns with precision — so you get
            results without the agency price tag. Start with a{" "}
            <strong className="text-foreground">14-day free trial</strong>, then ongoing management
            from <strong className="text-foreground">$100/week</strong>.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton large>Book Your Onboarding</CtaButton>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            14-day free trial · No commitment · Cancel anytime
          </p>

          {/* Quick facts */}
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { k: "48hrs", v: "From onboarding to live ads" },
              { k: "14 days", v: "Free trial — full service" },
              { k: "$100/wk", v: "Ongoing starting at" },
            ].map((f) => (
              <div key={f.k} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="text-sm text-muted-foreground">{f.v}</div>
                <div className="mt-1 font-display text-3xl font-extrabold text-primary">{f.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Why: ads shouldn't take months
          </h2>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              Most businesses lose weeks — sometimes months — waiting on traditional agencies:
              strategy calls, creative rounds, media plans, onboarding invoices. Meanwhile, your
              competitors are collecting the customers you could be reaching today.
            </p>
            <p>
              We built AI ADS Agency to fix that. Backed by{" "}
              <a
                href="https://growthmonster.org"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Growth Monster
              </a>
              , we combine proven ad strategy with real speed: audience research, creative, and
              campaign build-out happen in hours, not weeks. You approve, we launch — and your ads
              are live within 48 hours of onboarding.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                n: "1",
                t: "Book onboarding",
                d: "A quick call to understand your business, offer, and goals.",
              },
              {
                n: "2",
                t: "We build & launch",
                d: "Campaign setup, creative, and targeting — live in 48hrs.",
              },
              {
                n: "3",
                t: "We manage & optimize",
                d: "Continuous monitoring and optimization from $100/week.",
              },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-background p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display font-extrabold text-primary-foreground">
                  {s.n}
                </div>
                <h3 className="mt-4 font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Trusted by businesses like yours
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
            Backed by Growth Monster — the team behind results for brands across real estate,
            retail, design, and e-commerce.
          </p>
          <div className="mt-10 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {[
              {
                src: "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69ba0c67dac584656fb41454.png",
                alt: "First National",
              },
              {
                src: "https://vibe.filesafe.space/1778784211345089200/attachments/134f705e-1497-49a0-94d6-638d3e3bbf9a.png",
                alt: "BuyIt4U",
              },
              { wordmark: "Launcha" },
              {
                src: "https://vibe.filesafe.space/1778784211345089200/attachments/d4d5ca77-92d9-4ece-b67b-b37e84f72fb3.png",
                alt: "Kraft People",
              },
              {
                src: "https://vibe.filesafe.space/1778784211345089200/attachments/1dba6563-c1b3-4ca2-8c01-6c792c697e3c.png",
                alt: "The Off-Grid Shop",
              },
              {
                src: "https://vibe.filesafe.space/1778784211345089200/attachments/ecdced79-6dfa-4cb0-b196-cd041f032ede.png",
                alt: "Mi Co",
              },
              {
                src: "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69ba0c679ab5e26e086ddef0.png",
                alt: "Ray White",
              },
            ].map((c) => (
              <div
                key={c.alt ?? c.wordmark}
                className="flex h-20 items-center justify-center rounded-2xl border border-border bg-background p-4"
              >
                {c.wordmark ? (
                  <span className="font-display text-xl font-bold tracking-wide text-muted-foreground opacity-70 transition-opacity hover:opacity-100">
                    {c.wordmark}
                  </span>
                ) : (
                  <img
                    src={c.src}
                    alt={`${c.alt} logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain opacity-70 transition-opacity hover:opacity-100"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                q: "They immediately stepped in and delivered a key marketing document within an extremely tight timeframe — a very high professional standard, aligned perfectly with my branding.",
                n: "Ann-Maree",
                r: "SelectWise Property Group",
              },
              {
                q: "Very informative and knowledgeable. The team made the whole process simple and clear from day one.",
                n: "Lainie",
                r: "Client",
              },
              {
                q: "Thanks to the team's willingness to listen without judgement and simple, grounded strategies, I'm in a completely different place today.",
                n: "Reisha Terene",
                r: "Client",
              },
            ].map((t) => (
              <figure
                key={t.n}
                className="flex flex-col rounded-2xl border border-border bg-background p-6"
              >
                <div className="text-primary" aria-hidden>
                  ★★★★★
                </div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  "{t.q}"
                </blockquote>
                <figcaption className="mt-4">
                  <div className="font-bold text-foreground">{t.n}</div>
                  <div className="text-sm text-muted-foreground">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            The payoff: customers, not complexity
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            You don't pay for meetings, dashboards, or account managers. You pay for one thing —
            campaigns that bring in business. Here's what you get:
          </p>
          <div className="mt-12 grid gap-4 text-left md:grid-cols-2">
            {[
              {
                t: "Ads live in 48 hours",
                d: "Onboarding to launch in two days — no waiting, no delays.",
              },
              {
                t: "14-day free trial",
                d: "Experience the full service before you pay a cent.",
              },
              {
                t: "From $100/week management",
                d: "Ongoing optimization at a fraction of traditional agency fees.",
              },
              {
                t: "Continuous optimization",
                d: "Budgets, targeting, and creative tuned continuously for performance.",
              },
            ].map((b) => (
              <div key={b.t} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h3 className="font-bold text-foreground">{b.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / offer */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">One simple offer</h2>
          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-primary/40 bg-white/5 p-10 backdrop-blur">
            <div className="font-display text-6xl font-extrabold text-primary">$0</div>
            <p className="mt-2 font-semibold">First 14 days — free trial</p>
            <div className="my-6 h-px bg-white/15" />
            <p className="text-sm text-white/70">Then ongoing management</p>
            <div className="mt-1 font-display text-3xl font-extrabold">
              Starting at $100<span className="text-lg">/week</span>
            </div>
            <ul className="mt-8 space-y-3 text-left text-sm text-white/80">
              {[
                "Campaign strategy & setup",
                "Ad creative & copy",
                "Launch within 48 hours of onboarding",
                "Continuous monitoring & optimization",
                "Cancel anytime",
              ].map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-0.5 text-primary">✓</span>
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaButton large>Book Your Onboarding</CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA + booking */}
      <section id="onboarding" className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Logo className="mx-auto h-14 w-auto" />
          <h2 className="mt-8 text-3xl font-extrabold md:text-5xl">
            Ready for qualified leads in 48 hours?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Book your onboarding call today. Your 14-day free trial starts from the date of your
            onboarding call.
          </p>
          <div className="mt-10">
            <CtaButton large>Book Your Onboarding</CtaButton>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            AI ADS Agency is a service offering from{" "}
            <a
              href="https://growthmonster.org"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              growthmonster.org
            </a>
          </p>
          <BookingWidget />
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <Logo className="h-8 w-auto" />
          <p>© {new Date().getFullYear()} AI ADS Agency · A Growth Monster service</p>
        </div>
      </footer>
    </div>
  );
}

const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";
const CALENDAR_ID = "va3q63hRDonoLgp4AChu";

function BookingWidget() {
  const [slots, setSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = start.getTime() + 14 * 24 * 60 * 60 * 1000;
    setLoading(true);
    setError(null);
    fetchCalendarFreeSlots(CALENDAR_ID, start.getTime(), end)
      .then((data) => {
        const all: string[] = [];
        for (const day of Object.values(data)) {
          if (day?.slots) all.push(...day.slots);
        }
        setSlots(all);
      })
      .catch(() => setError("Couldn't load available times. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const slot of slots) {
      const key = slot.slice(0, 10);
      map.set(key, [...(map.get(key) ?? []), slot]);
    }
    return [...map.entries()];
  }, [slots]);

  const formatSlot = (slot: string) =>
    new Date(slot).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const formatDay = (key: string) =>
    new Date(key + "T12:00:00").toLocaleDateString([], {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    setSubmitting(true);
    setError(null);
    try {
      await submitCalendarBooking({
        locationId: LOCATION_ID,
        calendarId: CALENDAR_ID,
        ...form,
        selectedSlot,
        selectedTimezone: getBrowserTimezone(),
      });
      setBooked(true);
    } catch {
      setError("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (booked) {
    return (
      <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-primary/40 bg-card p-10">
        <h3 className="font-display text-2xl font-extrabold text-primary">You're booked! 🎉</h3>
        <p className="mt-3 text-muted-foreground">
          Your onboarding call is confirmed for{" "}
          <strong className="text-foreground">
            {new Date(selectedSlot!).toLocaleString([], {
              weekday: "long",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </strong>
          . We'll email you the details — your 14-day free trial starts now.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-border bg-card p-8 text-left shadow-sm">
      <h3 className="font-display text-xl font-extrabold">Book your onboarding</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Pick a time below — takes less than a minute.
      </p>

      {loading && <p className="mt-6 text-sm text-muted-foreground">Loading available times…</p>}
      {error && !loading && <p className="mt-6 text-sm text-destructive">{error}</p>}
      {!loading && !error && slots.length === 0 && (
        <p className="mt-6 text-sm text-muted-foreground">
          No open times in the next two weeks — check back soon.
        </p>
      )}

      {!loading && grouped.length > 0 && (
        <div className="mt-6 max-h-64 space-y-4 overflow-y-auto pr-1">
          {grouped.map(([day, daySlots]) => (
            <div key={day}>
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {formatDay(day)}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {daySlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={
                      selectedSlot === slot
                        ? "rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
                        : "rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                    }
                  >
                    {formatSlot(slot)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedSlot && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="First name"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              required
              placeholder="Last name"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            required
            type="tel"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground transition-colors hover:bg-lime-bright disabled:opacity-60"
          >
            {submitting ? "Booking…" : "Confirm Booking"}
          </button>
        </form>
      )}
    </div>
  );
}
