export type DriverHighlight = {
  id: string;
  name: string;
  vehicle: string;
  rating: number;
  trips: number;
  specialties: string[];
};

export const DRIVER_HIGHLIGHTS: DriverHighlight[] = [
  {
    id: "anika",
    name: "Anika Desai",
    vehicle: "Tesla Model Y",
    rating: 4.98,
    trips: 1824,
    specialties: ["Airport transfers", "Quiet ride mode", "Luggage assist"],
  },
  {
    id: "diego",
    name: "Diego Alvarez",
    vehicle: "Toyota Sienna Hybrid",
    rating: 4.95,
    trips: 2610,
    specialties: ["Group travel", "Campus shuttles", "Wheelchair access"],
  },
  {
    id: "leah",
    name: "Leah Thompson",
    vehicle: "Mercedes EQE",
    rating: 4.99,
    trips: 1436,
    specialties: ["Executive service", "Corporate events", "Onboard amenities"],
  },
];
