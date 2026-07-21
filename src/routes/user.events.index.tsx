import { createFileRoute, Link } from "@tanstack/react-router";
import { UserShell } from "@/components/layout/user-shell";
import { Bookmark, CalendarDays, MapPin, Users } from "lucide-react";
import { events, categories } from "@/lib/mock-data";
import { useState } from "react";

export const Route = createFileRoute("/user/events/")({
  component: EventsList,
  head: () => ({ meta: [{ title: "Events — Lumen" }] }),
});

function EventsList() {
  const [active, setActive] = useState<string>("All");
  const filtered = active === "All" ? events : events.filter((e) => e.category === active);

  return (
    <UserShell>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Discover</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Events near you</h1>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <select className="h-9 rounded-xl border border-hairline bg-surface/60 px-3 text-sm">
            <option>Sort: Trending</option>
            <option>Soonest</option>
            <option>Price low → high</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...categories.map((c) => c.name)].map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-3.5 py-1.5 text-xs transition-all ${
              active === c
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-hairline bg-surface/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <Link
            key={e.id}
            to="/user/events/$id"
            params={{ id: e.id }}
            className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/60 transition-all hover:-translate-y-0.5 hover:border-white/15"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={e.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />
              <button className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-hairline bg-background/70 backdrop-blur">
                <Bookmark className="h-3.5 w-3.5" />
              </button>
              <div className="absolute left-3 top-3 rounded-full border border-hairline bg-background/70 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground backdrop-blur">
                {e.category}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{e.organizer}</span>
                <span className="text-primary">{e.seatsLeft} left</span>
              </div>
              <h3 className="mt-2 text-[15px] font-semibold tracking-tight leading-snug line-clamp-2">{e.title}</h3>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" /> {e.date}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {e.city}</span>
                <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {e.seats.toLocaleString()}</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-4">
                <div className="text-sm font-semibold">{e.price === 0 ? "Free" : `$${e.price}`}</div>
                <span className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium transition-colors group-hover:bg-primary group-hover:text-primary-foreground">Register</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </UserShell>
  );
}
