export type EventCategory = "Conference" | "Workshop" | "Hackathon" | "Networking" | "Concert" | "Meetup";

export interface Event {
  id: string;
  title: string;
  category: EventCategory;
  organizer: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  seats: number;
  seatsLeft: number;
  price: number;
  image: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

const IMG = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1200&q=70`;

export const events: Event[] = [
  {
    id: "evt-001",
    title: "Frontiers 2026 — The AI Product Summit",
    category: "Conference",
    organizer: "Frontiers Labs",
    date: "Mar 14, 2026",
    time: "09:00 — 18:00",
    venue: "Moscone West",
    city: "San Francisco",
    seats: 2400,
    seatsLeft: 312,
    price: 449,
    image: IMG("photo-1540575467063-178a50c2df87"),
    description:
      "Two intense days with builders shipping the next generation of AI products. Talks, workshops, and late-night demos.",
    tags: ["AI", "Product", "Design"],
    featured: true,
  },
  {
    id: "evt-002",
    title: "Neon Nights — Electronic Music Festival",
    category: "Concert",
    organizer: "Pulse Collective",
    date: "Apr 06, 2026",
    time: "20:00 — 04:00",
    venue: "The Warehouse",
    city: "Berlin",
    seats: 3200,
    seatsLeft: 890,
    price: 89,
    image: IMG("photo-1470229722913-7c0e2dbbafd3"),
    description: "A single-stage electronic showcase curated by the Pulse residents.",
    tags: ["Music", "Nightlife"],
  },
  {
    id: "evt-003",
    title: "Prototype — 48h Design Hackathon",
    category: "Hackathon",
    organizer: "Northwind",
    date: "May 22, 2026",
    time: "48h",
    venue: "Loft Studios",
    city: "New York",
    seats: 300,
    seatsLeft: 74,
    price: 0,
    image: IMG("photo-1517048676732-d65bc937f952"),
    description: "48 hours. Real problems. Working prototypes. Judged by design leaders.",
    tags: ["Design", "Build"],
    featured: true,
  },
  {
    id: "evt-004",
    title: "Founders Roundtable — Series A Playbook",
    category: "Networking",
    organizer: "Cadence Capital",
    date: "Feb 28, 2026",
    time: "18:30 — 22:00",
    venue: "Private Rooftop",
    city: "London",
    seats: 60,
    seatsLeft: 8,
    price: 0,
    image: IMG("photo-1511795409834-ef04bbd61622"),
    description: "Invite-only dinner. Fireside chats with three recently-raised founders.",
    tags: ["Startup", "Invite"],
  },
  {
    id: "evt-005",
    title: "TypeScript at Scale — Live Workshop",
    category: "Workshop",
    organizer: "Kernel",
    date: "Mar 03, 2026",
    time: "10:00 — 16:00",
    venue: "Online",
    city: "Remote",
    seats: 500,
    seatsLeft: 210,
    price: 149,
    image: IMG("photo-1461749280684-dccba630e2f6"),
    description: "Hands-on patterns for teams shipping large TypeScript monorepos.",
    tags: ["Engineering", "Remote"],
  },
  {
    id: "evt-006",
    title: "Design Systems Meetup Vol. 12",
    category: "Meetup",
    organizer: "DS Collective",
    date: "Feb 12, 2026",
    time: "19:00 — 22:00",
    venue: "Framer HQ",
    city: "Amsterdam",
    seats: 180,
    seatsLeft: 22,
    price: 0,
    image: IMG("photo-1558655146-9f40138edfeb"),
    description: "Three lightning talks from designers at Framer, Linear, and Vercel.",
    tags: ["Design", "Community"],
  },
];

export const categories = [
  { name: "Conference", count: 12, icon: "🎤" },
  { name: "Workshop", count: 24, icon: "🛠" },
  { name: "Hackathon", count: 6, icon: "⚡" },
  { name: "Networking", count: 18, icon: "🤝" },
  { name: "Concert", count: 9, icon: "🎧" },
  { name: "Meetup", count: 31, icon: "✦" },
] as const;

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  date: string;
  seats: number;
  amount: number;
  status: "confirmed" | "pending" | "cancelled";
  paymentStatus: "paid" | "pending" | "refunded";
}

export const bookings: Booking[] = [
  { id: "BK-8821", eventId: "evt-001", eventTitle: "Frontiers 2026", date: "Mar 14, 2026", seats: 1, amount: 449, status: "confirmed", paymentStatus: "paid" },
  { id: "BK-8814", eventId: "evt-005", eventTitle: "TypeScript at Scale", date: "Mar 03, 2026", seats: 2, amount: 298, status: "confirmed", paymentStatus: "paid" },
  { id: "BK-8790", eventId: "evt-006", eventTitle: "Design Systems Meetup Vol. 12", date: "Feb 12, 2026", seats: 1, amount: 0, status: "pending", paymentStatus: "pending" },
  { id: "BK-8712", eventId: "evt-002", eventTitle: "Neon Nights", date: "Apr 06, 2026", seats: 3, amount: 267, status: "cancelled", paymentStatus: "refunded" },
];

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Attendee" | "Organizer" | "Admin";
  status: "active" | "suspended";
  joined: string;
  avatar: string;
}

export const users: AdminUser[] = [
  { id: "u-01", name: "Elena Marchetti", email: "elena@studio.co", role: "Organizer", status: "active", joined: "Aug 12, 2025", avatar: "EM" },
  { id: "u-02", name: "Kenji Watanabe", email: "kenji@northwind.io", role: "Attendee", status: "active", joined: "Sep 03, 2025", avatar: "KW" },
  { id: "u-03", name: "Amara Okafor", email: "amara@pulse.fm", role: "Organizer", status: "active", joined: "Oct 21, 2025", avatar: "AO" },
  { id: "u-04", name: "Nils Berg", email: "nils@kernel.dev", role: "Attendee", status: "suspended", joined: "Nov 07, 2025", avatar: "NB" },
  { id: "u-05", name: "Priya Raman", email: "priya@ds.co", role: "Admin", status: "active", joined: "Jul 30, 2025", avatar: "PR" },
  { id: "u-06", name: "Diego Alvarez", email: "diego@cadence.vc", role: "Attendee", status: "active", joined: "Dec 11, 2025", avatar: "DA" },
];

export const revenueSeries = [
  { m: "Jul", v: 12400 },
  { m: "Aug", v: 18900 },
  { m: "Sep", v: 22100 },
  { m: "Oct", v: 31200 },
  { m: "Nov", v: 28800 },
  { m: "Dec", v: 41500 },
  { m: "Jan", v: 47200 },
];
