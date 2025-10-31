"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Shuffle,
  Users,
  Leaf,
  GaugeCircle,
} from "lucide-react";
import { LOCATION_OPTIONS } from "@/data/locations";
import { RIDE_TIERS } from "@/data/rides";

type FormState = {
  pickupId: string;
  dropoffId: string;
  rideTierId: string;
  passengers: number;
  departure: string;
};

const locationMap = new Map(LOCATION_OPTIONS.map((location) => [location.id, location]));
const SPEED_KM_PER_MIN = 0.9; // ~54 km/h

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const toISOStringMinutes = (date: Date) => {
  const copy = new Date(date);
  copy.setSeconds(0, 0);
  return copy.toISOString().slice(0, 16);
};

const getDefaultDeparture = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() + 20);
  return toISOStringMinutes(date);
};

const haversineKm = (aLat: number, aLon: number, bLat: number, bLon: number) => {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(bLat - aLat);
  const dLon = toRad(bLon - aLon);
  const lat1 = toRad(aLat);
  const lat2 = toRad(bLat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);

  const a =
    sinDLat * sinDLat +
    sinDLon * sinDLon * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

export function BookingForm() {
  const [advanced, setAdvanced] = useState(false);
  const [form, setForm] = useState<FormState>({
    pickupId: "downtown",
    dropoffId: "airport",
    rideTierId: "go",
    passengers: 1,
    departure: getDefaultDeparture(),
  });

  const estimate = useMemo(() => {
    const pickup = locationMap.get(form.pickupId);
    const dropoff = locationMap.get(form.dropoffId);
    const tier = RIDE_TIERS.find((item) => item.id === form.rideTierId) ?? RIDE_TIERS[0];

    if (!pickup || !dropoff) {
      return null;
    }

    const distanceKm = Math.max(
      1,
      haversineKm(pickup.latitude, pickup.longitude, dropoff.latitude, dropoff.longitude) +
        (form.rideTierId === "share" ? 2.5 : 0),
    );
    const travelMinutes = Math.max(8, Math.round(distanceKm / SPEED_KM_PER_MIN));
    const price =
      tier.baseFare + distanceKm * tier.perKilometer + travelMinutes * tier.perMinute;
    const surgeMultiplier =
      new Date(form.departure).getHours() >= 17 && new Date(form.departure).getHours() <= 20
        ? 1.18
        : 1;
    const totalPrice = price * surgeMultiplier;
    const emissionsSavedKg =
      tier.id === "share" ? Math.round(distanceKm * 0.21 * 100) / 100 : distanceKm * 0.05;

    return {
      tier,
      distanceKm,
      travelMinutes,
      price: totalPrice,
      surgeMultiplier,
      emissionsSavedKg,
    };
  }, [form]);

  const handleChange = (update: Partial<FormState>) => {
    setForm((previous) => ({ ...previous, ...update }));
  };

  return (
    <section className="relative w-full overflow-hidden rounded-3xl border border-zinc-100 bg-white/90 p-6 shadow-xl shadow-zinc-900/5 backdrop-blur-sm transition hover:shadow-2xl hover:shadow-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900/90">
      <div className="absolute inset-x-8 top-8 -z-10 h-56 rounded-full bg-gradient-to-r from-emerald-400/20 via-cyan-400/10 to-emerald-400/20 blur-3xl" />
      <header className="flex flex-col gap-2 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-100">
          <GaugeCircle className="size-4" />
          Live ETA & pricing preview
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Plan your next ride
        </h2>
        <p className="max-w-xl text-base text-zinc-600 dark:text-zinc-400">
          Smart routing predicts the best driver for your route. Set your pickup to see
          live pricing and sustainability gains before you confirm.
        </p>
      </header>

      <form className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <MapPin className="size-4" />
            Pickup location
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 shadow-sm focus-within:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-950">
            <select
              className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none dark:text-zinc-50"
              value={form.pickupId}
              onChange={(event) => handleChange({ pickupId: event.target.value })}
            >
              {LOCATION_OPTIONS.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {(locationMap.get(form.pickupId)?.description || "").toString()}
          </p>
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <MapPin className="size-4 rotate-180" />
            Dropoff location
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 shadow-sm focus-within:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-950">
            <select
              className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none dark:text-zinc-50"
              value={form.dropoffId}
              onChange={(event) => handleChange({ dropoffId: event.target.value })}
            >
              {LOCATION_OPTIONS.filter((location) => location.id !== form.pickupId).map(
                (location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ),
              )}
            </select>
            <button
              type="button"
              onClick={() =>
                handleChange({ pickupId: form.dropoffId, dropoffId: form.pickupId })
              }
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-2 text-zinc-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-emerald-500/60 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
            >
              <Shuffle className="size-4" />
            </button>
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {(locationMap.get(form.dropoffId)?.description || "").toString()}
          </p>
        </div>

        <div>
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <Users className="size-4" />
            Passengers
          </label>
          <div className="mt-2 flex items-center rounded-2xl border border-zinc-200 bg-white px-3 py-2 shadow-sm focus-within:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-950">
            <input
              type="number"
              min={1}
              max={6}
              value={form.passengers}
              onChange={(event) =>
                handleChange({ passengers: Number(event.target.value) || 1 })
              }
              className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none dark:text-zinc-50"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <Calendar className="size-4" />
            Departure
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 shadow-sm focus-within:border-emerald-400 dark:border-zinc-700 dark:bg-zinc-950">
            <input
              type="datetime-local"
              value={form.departure}
              onChange={(event) => handleChange({ departure: event.target.value })}
              className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none dark:text-zinc-50"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <Clock className="size-4" />
            Ride Tier
          </label>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {RIDE_TIERS.map((tier) => {
              const isActive = tier.id === form.rideTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleChange({ rideTierId: tier.id })}
                  className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                    isActive
                      ? "border-emerald-400 bg-white shadow-lg shadow-emerald-500/25 dark:border-emerald-500/70 dark:bg-zinc-900"
                      : "border-zinc-200 bg-white/70 hover:border-emerald-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-emerald-500/40"
                  }`}
                >
                  <div
                    aria-hidden
                    className={`absolute -right-10 top-0 h-40 w-40 rotate-12 rounded-full bg-gradient-to-br ${tier.accent} opacity-0 transition group-hover:opacity-80 ${
                      isActive ? "opacity-80" : ""
                    }`}
                  />
                  <div className="relative flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
                        {tier.name}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">
                        ETA {tier.etaMinutes[0]}-{tier.etaMinutes[1]}m
                      </span>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {tier.description}
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {tier.features.map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </form>

      {estimate && (
        <div className="mt-6 grid gap-4 rounded-2xl border border-zinc-100 bg-gradient-to-br from-emerald-500/10 via-white to-white p-5 shadow-inner dark:border-zinc-800 dark:from-emerald-500/10 dark:via-zinc-950 dark:to-zinc-950">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500 dark:text-emerald-300">
              Estimated fare
            </p>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
                {formatCurrency(estimate.price)}
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
                {estimate.tier.name} · {estimate.distanceKm.toFixed(1)} km · {estimate.travelMinutes} min
              </span>
              {estimate.surgeMultiplier > 1 && (
                <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                  Surge active · {Math.round((estimate.surgeMultiplier - 1) * 100)}% uplift
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-zinc-600 dark:text-zinc-400">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1.5 dark:border-zinc-700">
              <Clock className="size-4 text-emerald-500" />
              Pickup window {estimate.tier.etaMinutes[0]}-{estimate.tier.etaMinutes[1]} min
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1.5 dark:border-zinc-700">
              <Leaf className="size-4 text-emerald-500" />
              {estimate.emissionsSavedKg.toFixed(2)}kg CO₂ saved
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1.5 dark:border-zinc-700">
              <Users className="size-4 text-emerald-500" />
              Seats for {form.passengers} passenger{form.passengers === 1 ? "" : "s"}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Reserve now and your driver receives the route, traffic profile, and curbside
              access pass instantly.
            </p>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              onClick={() => {
                setAdvanced(true);
                window?.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
              }}
            >
              Continue to fleet availability
            </button>
          </div>
        </div>
      )}

      {advanced && (
        <div className="mt-6 grid gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Fleet availability snapshot
          </h3>
          <p>
            Drivers in your area are staging near {locationMap.get(form.pickupId)?.name}.
            Executive Black vehicles offer premium amenities, while Swift Go keeps your ride
            efficient and affordable.
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {RIDE_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="rounded-xl border border-zinc-200 bg-white/70 p-3 text-xs font-medium text-zinc-500 transition hover:border-emerald-300 hover:bg-white dark:border-zinc-700 dark:bg-zinc-950/80 dark:text-zinc-400 dark:hover:border-emerald-500/50"
              >
                <div className="flex items-center justify-between text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                  {tier.name}
                  <span className="text-emerald-500 dark:text-emerald-300">
                    {tier.etaMinutes[0]}–{tier.etaMinutes[1]}m
                  </span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-wide">Fleet readiness</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <span
                    className={`block h-full bg-gradient-to-r ${tier.accent}`}
                    style={{
                      width: `${Math.min(100, 20 + tier.baseFare * 4)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
