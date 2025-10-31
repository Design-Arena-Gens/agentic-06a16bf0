export type LocationOption = {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
};

export const LOCATION_OPTIONS: LocationOption[] = [
  {
    id: "downtown",
    name: "Downtown Core",
    description: "Financial district and entertainment hub",
    latitude: 40.7127,
    longitude: -74.0134,
  },
  {
    id: "airport",
    name: "International Airport",
    description: "Terminal 4 departures curbside",
    latitude: 40.6437,
    longitude: -73.782,
  },
  {
    id: "university",
    name: "Riverside University",
    description: "Main campus promenade",
    latitude: 40.7295,
    longitude: -73.9974,
  },
  {
    id: "harbor",
    name: "Seaport & Harbor",
    description: "Pier 17 rideshare zone",
    latitude: 40.7069,
    longitude: -74.0038,
  },
  {
    id: "tech-park",
    name: "Innovation Tech Park",
    description: "Building C mobility lounge",
    latitude: 40.7552,
    longitude: -73.9832,
  },
  {
    id: "stadium",
    name: "Metro Stadium",
    description: "Gate 5 premium pickup",
    latitude: 40.8296,
    longitude: -73.9262,
  },
];
