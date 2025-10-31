import { ArrowUpRight, Sparkles } from "lucide-react";
import { RIDE_TIERS } from "@/data/rides";

export function RideTierGrid() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-zinc-100 bg-white/95 p-8 shadow-lg shadow-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="absolute -top-32 -right-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <header className="flex flex-col gap-2 pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
          <Sparkles className="size-4" />
          Personalized fleet
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Choose the ride that fits your moment
        </h2>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          Every tier is vetted nightly for safety, vehicle health, and rider experience.
          Your passengers receive live driver bios, curbside instructions, and climate
          impact data for each trip.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {RIDE_TIERS.map((tier) => (
          <article
            key={tier.id}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950/80 dark:hover:border-emerald-500/40"
          >
            <div
              aria-hidden
              className={`absolute inset-x-6 top-6 h-32 rounded-3xl bg-gradient-to-r ${tier.accent} opacity-10 transition group-hover:opacity-40`}
            />
            <div className="relative flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  {tier.name}
                </h3>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
                  {tier.etaMinutes[0]}–{tier.etaMinutes[1]} min
                </span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{tier.description}</p>
              <dl className="grid grid-cols-2 gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-400">Base fare</dt>
                  <dd className="font-semibold">${tier.baseFare.toFixed(2)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-400">Per km</dt>
                  <dd className="font-semibold">${tier.perKilometer.toFixed(2)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-400">Per minute</dt>
                  <dd className="font-semibold">${tier.perMinute.toFixed(2)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-400">
                    Fleet focus
                  </dt>
                  <dd className="font-semibold capitalize">
                    {tier.id === "share"
                      ? "Efficient pooling"
                      : tier.id === "executive"
                        ? "Premium"
                        : "Everyday"}
                  </dd>
                </div>
              </dl>
            </div>
            <ul className="relative mt-6 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1.5 rounded-full bg-emerald-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Request {tier.name}
              <ArrowUpRight className="size-4" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
