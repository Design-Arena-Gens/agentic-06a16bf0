import { Award, CarFront } from "lucide-react";
import { DRIVER_HIGHLIGHTS } from "@/data/drivers";

export function DriverSpotlight() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-zinc-100 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 p-8 text-zinc-50 shadow-xl shadow-emerald-500/20 dark:border-zinc-700 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-900">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-500/30 via-transparent to-transparent blur-2xl" />
      <header className="flex flex-col gap-2 pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
          <CarFront className="size-4" />
          Pro certified drivers
        </div>
        <h2 className="text-3xl font-semibold leading-tight text-white">
          Meet the people behind the wheel
        </h2>
        <p className="max-w-3xl text-base text-zinc-300">
          Every SwiftLoop captain completes quarterly vehicle inspections, defensive
          driving refreshers, and hospitality training. Match with drivers who know your
          routes and anticipate your curbside needs.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {DRIVER_HIGHLIGHTS.map((driver) => (
          <article
            key={driver.id}
            className="group relative flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-emerald-300/60 hover:bg-white/10"
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-white">{driver.name}</span>
                <span className="text-sm text-zinc-300">{driver.vehicle}</span>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                <Award className="size-3.5" />
                {driver.rating.toFixed(2)}
              </span>
            </div>

            <div className="space-y-3 text-sm text-zinc-200">
              <div>
                <span className="text-xs uppercase tracking-wide text-zinc-400">
                  Specialty routes
                </span>
                <ul className="mt-2 space-y-1">
                  {driver.specialties.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 inline-block size-1.5 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs uppercase tracking-wide text-zinc-400">
                Completed {driver.trips.toLocaleString()} flawless trips
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
