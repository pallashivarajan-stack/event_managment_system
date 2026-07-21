import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { UserShell } from "@/components/layout/user-shell";
import { ArrowLeft, CalendarDays, Clock, MapPin, Share2, Ticket, Users } from "lucide-react";
import { events } from "@/lib/mock-data";

export const Route = createFileRoute("/user/events/$id")({
  loader: ({ params }) => {
    const event = events.find((e) => e.id === params.id);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.event.title} — Lumen` }, { name: "description", content: loaderData.event.description }]
      : [{ title: "Event — Lumen" }],
  }),
  component: EventDetail,
  notFoundComponent: () => (
    <UserShell><div className="py-20 text-center text-muted-foreground">Event not found.</div></UserShell>
  ),
});

function EventDetail() {
  const { event: e } = Route.useLoaderData();

  return (
    <UserShell>
      <Link to="/user/events" className="mb-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to events
      </Link>

      <div className="relative overflow-hidden rounded-3xl border border-hairline">
        <img src={e.image} alt="" className="h-[420px] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-8">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
            <span className="rounded-full border border-hairline bg-background/60 px-2.5 py-1 backdrop-blur">{e.category}</span>
            <span>{e.organizer}</span>
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{e.title}</h1>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="grid grid-cols-3 gap-3">
            <InfoTile icon={<CalendarDays className="h-4 w-4" />} label="Date" value={e.date} />
            <InfoTile icon={<Clock className="h-4 w-4" />} label="Time" value={e.time} />
            <InfoTile icon={<MapPin className="h-4 w-4" />} label="Venue" value={`${e.venue}, ${e.city}`} />
          </div>

          <section className="mt-10">
            <h2 className="text-lg font-semibold">About</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {e.description} Expect a curated day of talks, hands-on workshops and evening receptions. The room is deliberately small — every attendee is here for a reason.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold">Agenda</h2>
            <div className="mt-4 space-y-3">
              {[
                { t: "09:00", l: "Doors + breakfast" },
                { t: "10:00", l: "Opening keynote" },
                { t: "12:00", l: "Lunch & 1:1s" },
                { t: "14:00", l: "Workshops track" },
                { t: "18:00", l: "Closing reception" },
              ].map((s) => (
                <div key={s.t} className="flex items-center gap-4 rounded-xl border border-hairline bg-surface/60 p-4">
                  <div className="w-16 text-sm font-mono text-primary">{s.t}</div>
                  <div className="text-sm">{s.l}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold">Speakers</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {["Elena M.", "Kenji W.", "Amara O.", "Nils B."].map((n) => (
                <div key={n} className="rounded-2xl border border-hairline bg-surface/60 p-4 text-center">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary/40 to-primary/10 text-sm font-semibold">
                    {n.split(" ").map((s) => s[0]).join("")}
                  </div>
                  <div className="mt-3 text-sm font-medium">{n}</div>
                  <div className="text-[11px] text-muted-foreground">Speaker</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky booking */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-hairline bg-surface/60 p-6 shadow-elevated">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-3xl font-semibold">{e.price === 0 ? "Free" : `$${e.price}`}</div>
                <div className="text-[11px] text-muted-foreground">per attendee</div>
              </div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary">{e.seatsLeft} left</span>
            </div>
            <div className="mt-5 space-y-2 text-sm">
              <Row icon={<Users className="h-3.5 w-3.5" />} label="Capacity" value={e.seats.toLocaleString()} />
              <Row icon={<Ticket className="h-3.5 w-3.5" />} label="Ticket type" value="General" />
              <Row icon={<MapPin className="h-3.5 w-3.5" />} label="Venue" value={e.venue} />
            </div>
            <button className="mt-6 h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(78,150,255,0.6)]">
              Register now
            </button>
            <button className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-hairline text-xs text-muted-foreground hover:text-foreground">
              <Share2 className="h-3.5 w-3.5" /> Share event
            </button>
          </div>
        </aside>
      </div>
    </UserShell>
  );
}

function InfoTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface/60 p-4">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        <span className="text-primary">{icon}</span>{label}
      </div>
      <div className="mt-2 text-sm font-medium">{value}</div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted-foreground">
      <span className="inline-flex items-center gap-2 text-xs">{icon}{label}</span>
      <span className="text-sm text-foreground">{value}</span>
    </div>
  );
}
