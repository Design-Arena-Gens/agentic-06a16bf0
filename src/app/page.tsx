import { ArrowRight, Leaf, ShieldCheck, Zap } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { RideTierGrid } from "@/components/ride-tier-grid";
import { DriverSpotlight } from "@/components/driver-spotlight";
import { TestimonialShowcase } from "@/components/testimonial-showcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-50">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-x-0 top-[-6rem] -z-10 transform-gpu blur-3xl">
          <div className="mx-auto h-[26rem] w-[42rem] rounded-full bg-gradient-to-br from-emerald-400/40 via-cyan-400/30 to-emerald-300/40 opacity-70" />
        </div>
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-white via-white to-transparent dark:from-zinc-950 dark:via-zinc-950" />

        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16 px-6 pb-24 pt-12 sm:px-8 lg:px-10">
          <header className="flex flex-col gap-6">
            <nav className="flex items-center justify-between rounded-full border border-white/60 bg-white/80 px-5 py-3 shadow-lg shadow-emerald-100/40 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-none">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 text-base font-semibold text-white shadow-lg shadow-emerald-500/30">
                  SL
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
                    SwiftLoop
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
                    Ride network
                  </span>
                </div>
              </div>
              <div className="hidden items-center gap-4 text-sm font-semibold text-zinc-500 sm:flex dark:text-zinc-300">
                <button className="rounded-full px-4 py-2 transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  Platform
                </button>
                <button className="rounded-full px-4 py-2 transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  Fleet
                </button>
                <button className="rounded-full px-4 py-2 transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  Enterprise
                </button>
              </div>
              <button className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
                Launch console
                <ArrowRight className="size-4" />
              </button>
            </nav>

            <div className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
                  Urban ride infrastructure
                </div>
                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
                  Frictionless city rides with live fleet intelligence.
                </h1>
                <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-300">
                  SwiftLoop unifies on-demand, scheduled, and shared rides into a single
                  control center. Predictive dispatch keeps your schedule on time while
                  reducing emissions up to 43% per trip.
                </p>
                <div className="grid gap-4 text-sm sm:grid-cols-3">
                  <div className="rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                    <p className="text-2xl font-semibold text-zinc-900 dark:text-white">
                      18k+
                    </p>
                    <p className="text-xs uppercase tracking-wide text-zinc-500">
                      Daily riders routed
                    </p>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                    <p className="text-2xl font-semibold text-zinc-900 dark:text-white">
                      99.3%
                    </p>
                    <p className="text-xs uppercase tracking-wide text-zinc-500">
                      On-time arrivals
                    </p>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                    <p className="text-2xl font-semibold text-zinc-900 dark:text-white">
                      -38%
                    </p>
                    <p className="text-xs uppercase tracking-wide text-zinc-500">
                      Carbon per kilometer
                    </p>
                  </div>
                </div>
              </div>
              <BookingForm />
            </div>
          </header>

          <section className="grid gap-6 rounded-3xl border border-zinc-100 bg-white/90 p-8 shadow-xl shadow-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Predictive dispatch",
                  description:
                    "Live signals monitor demand, pairing riders with the closest certified driver in seconds.",
                  icon: <Zap className="size-5 text-emerald-500" />,
                },
                {
                  title: "Safety-first fleet",
                  description:
                    "Bi-weekly vehicle checks, biometric check-ins, and 24/7 live assistance for every ride.",
                  icon: <ShieldCheck className="size-5 text-emerald-500" />,
                },
                {
                  title: "Greener miles",
                  description:
                    "Hybrid and EV priority routing with carbon offsets automatically applied to every trip.",
                  icon: <Leaf className="size-5 text-emerald-500" />,
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/80"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {feature.title}
                    {feature.icon}
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/80 p-6 text-sm text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
              Dispatch dashboards, fleet monitoring, and smart billing integrate with your
              existing workplace tools. Launch SwiftLoop in under 12 days with our
              implementation crew.
            </div>
          </section>

          <RideTierGrid />
          <DriverSpotlight />
          <TestimonialShowcase />

          <section className="overflow-hidden rounded-3xl border border-zinc-100 bg-gradient-to-br from-emerald-500 via-emerald-600 to-cyan-500 p-8 text-white shadow-xl shadow-emerald-500/20 dark:border-emerald-400/50">
            <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-semibold leading-tight">
                  Ready to orchestrate rides at scale?
                </h2>
                <p className="text-base text-emerald-50/90">
                  Connect SwiftLoop to your workplace calendars or booking tools and watch
                  rides auto-dispatch with predictive ETAs. Our team configures curbside
                  passes, preferred drivers, and billing on day one.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                  <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-emerald-600 transition hover:bg-emerald-50">
                    Book a launch call
                    <ArrowRight className="size-4" />
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2 text-white transition hover:bg-white/10">
                    Download ops deck
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
              <div className="grid gap-4 rounded-3xl border border-white/40 bg-white/10 p-6 text-sm">
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-wide text-emerald-100">Global NPS</span>
                  <span className="text-2xl font-semibold">71</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-wide text-emerald-100">
                    Fleet utilisation
                  </span>
                  <span className="text-2xl font-semibold">84%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-wide text-emerald-100">
                    Avg dispatch time
                  </span>
                  <span className="text-2xl font-semibold">11s</span>
                </div>
                <p className="text-emerald-50/90">
                  Dispatch algorithms monitor demand across micro-zones, balancing driver
                  earnings with rider SLAs. You get transparent analytics by city, rider
                  cohort, and campus.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <footer className="border-t border-zinc-200 bg-white/80 py-10 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/90 dark:text-zinc-400">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-6 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-zinc-400">
              SwiftLoop Mobility Network
            </div>
            <div className="flex items-center gap-3">
              <span>Terms</span>
              <span>Privacy</span>
              <span>Status</span>
            </div>
          </div>
          <p>© {new Date().getFullYear()} SwiftLoop, Inc. All rides covered by ProShield.</p>
        </div>
      </footer>
    </div>
  );
}
