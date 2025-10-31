export type RideTier = {
  id: string;
  name: string;
  description: string;
  baseFare: number;
  perKilometer: number;
  perMinute: number;
  etaMinutes: [number, number];
  features: string[];
  accent: string;
};

export const RIDE_TIERS: RideTier[] = [
  {
    id: "go",
    name: "Swift Go",
    description: "Fast, affordable rides for everyday trips.",
    baseFare: 3.5,
    perKilometer: 0.85,
    perMinute: 0.25,
    etaMinutes: [2, 4],
    features: ["Hybrid vehicles", "All drivers Pro Certified", "Instant arrival tracking"],
    accent: "from-emerald-500 to-teal-400",
  },
  {
    id: "comfort",
    name: "Comfort Plus",
    description: "Roomier vehicles with more space and comfort.",
    baseFare: 6.5,
    perKilometer: 1.15,
    perMinute: 0.38,
    etaMinutes: [4, 7],
    features: ["Quiet ride mode", "In-car Wi-Fi", "Five-star drivers"],
    accent: "from-sky-500 to-indigo-500",
  },
  {
    id: "executive",
    name: "Executive Black",
    description: "Premium rides with professional chauffeurs.",
    baseFare: 14,
    perKilometer: 2.25,
    perMinute: 0.75,
    etaMinutes: [6, 10],
    features: ["Black sedan fleet", "Onboard refreshments", "Priority curb access"],
    accent: "from-zinc-900 to-slate-700",
  },
  {
    id: "share",
    name: "Loop Share",
    description: "Shared trips that match you with nearby riders.",
    baseFare: 2.25,
    perKilometer: 0.55,
    perMinute: 0.18,
    etaMinutes: [3, 5],
    features: ["Smart pooling routes", "Carbon-neutral rides", "Up to 40% cheaper"],
    accent: "from-amber-500 to-orange-400",
  },
];
