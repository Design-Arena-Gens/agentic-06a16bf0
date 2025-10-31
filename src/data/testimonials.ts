export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rideCount: number;
  highlight: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "startups",
    name: "Priya K.",
    role: "Startup Operations",
    quote:
      "SwiftLoop streamlined our daily commuter shuttles. The scheduling tools and live fleet view give us total control without the overhead.",
    rideCount: 128,
    highlight: "Saved 11 hrs / week",
  },
  {
    id: "musician",
    name: "Miles D.",
    role: "Touring Musician",
    quote:
      "I rely on Executive Black to catch red-eye flights and late-night gigs. Drivers know my preferences and always arrive early.",
    rideCount: 86,
    highlight: "100% on-time pickup",
  },
  {
    id: "student",
    name: "Daniela R.",
    role: "Graduate Student",
    quote:
      "Loop Share makes city living affordable. The app pairs me with other campus riders in minutes and the rides are greener.",
    rideCount: 212,
    highlight: "43% avg fare savings",
  },
];
