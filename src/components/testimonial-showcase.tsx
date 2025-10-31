import { MessageCircleHeart } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialShowcase() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-zinc-100 bg-white/90 p-8 shadow-xl shadow-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-emerald-300/30 blur-3xl" />
      <header className="flex flex-col gap-2 pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
          <MessageCircleHeart className="size-4" />
          Loved by riders & teams
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Trusted by fast-moving teams and frequent travelers
        </h2>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          SwiftLoop powers commutes, airport runs, and campus rounds with reliability
          scores above 99.2%. Here’s what our community is saying this week.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((testimonial) => (
          <figure
            key={testimonial.id}
            className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-700 transition hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200"
          >
            <blockquote className="text-sm leading-relaxed">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="flex flex-col gap-1">
              <span className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {testimonial.name}
              </span>
              <span className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {testimonial.role}
              </span>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
                {testimonial.highlight}
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {testimonial.rideCount.toLocaleString()} rides completed
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
