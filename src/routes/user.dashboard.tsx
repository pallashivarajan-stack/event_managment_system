import { createFileRoute, Link } from "@tanstack/react-router";
import { UserShell } from "@/components/layout/user-shell";
import { ArrowUpRight, Bookmark, CalendarDays, Clock, MapPin, TrendingUp, Ticket } from "lucide-react";
import { events, bookings } from "@/lib/mock-data";

export const Route = createFileRoute("/user/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — Lumen" }, { name: "robots", content: "noindex" }] }),
});

function Dashboard() {
  const upcoming = events.slice(0, 3);
  return (
    <UserShell>
      <div className="mb-8">
        <div className="text-xs text-muted-foreground">Good morning</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">Chaitanya</h1>
        <p className="mt-1 text-sm text-muted-foreground">Here's what's happening across your events this week.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Upcoming" value="4" trend="+2 this week" icon={<CalendarDays className="h-4 w-4" />} />
        <StatCard label="Registered" value="12" trend="+3" icon={<Ticket className="h-4 w-4" />} />
        <StatCard label="Saved" value="27" trend="+5" icon={<Bookmark className="h-4 w-4" />} />
        <StatCard label="Attended" value="48" trend="+8 this month" icon={<TrendingUp className="h-4 w-4" />} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-hairline bg-surface/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Upcoming events</h2>
            <Link to="/user/events" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              See all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-5 divide-y divide-hairline">
            {upcoming.map((e) => (
              <Link key={e.id} to="/user/events/$id" params={{ id: e.id }} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0 group">
                <img src={e.image} alt="" className="h-16 w-24 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{e.title}</div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" /> {e.date}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {e.time}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {e.city}</span>
                  </div>
                </div>
                <div className="rounded-full border border-hairline bg-background/40 px-2.5 py-1 text-[10px] text-muted-foreground">{e.category}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
            <h3 className="text-sm font-semibold">Announcement</h3>
            <p className="mt-2 text-sm text-muted-foreground">Frontiers 2026 doors open 8:30am — arrive early for the founders breakfast.</p>
            <button className="mt-4 text-xs text-primary hover:underline">Open details</button>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
            <h3 className="text-sm font-semibold">Recent bookings</h3>
            <div className="mt-3 space-y-3">
              {bookings.slice(0, 3).map((b) => (
                <div key={b.id} className="flex items-center justify-between text-sm">
                  <div className="min-w-0">
                    <div className="truncate">{b.eventTitle}</div>
                    <div className="text-[11px] text-muted-foreground">{b.id} • {b.date}</div>
                  </div>
                  <StatusPill status={b.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-hairline bg-surface/60 p-6">
        <h2 className="text-base font-semibold">Activity</h2>
        <div className="mt-5 space-y-5">
          {[
            { t: "Booked Frontiers 2026 — AI Product Summit", ago: "2h ago" },
            { t: "Saved Design Systems Meetup Vol. 12", ago: "1d ago" },
            { t: "Cancelled Neon Nights ticket", ago: "3d ago" },
            { t: "Joined Lumen", ago: "2 weeks ago" },
          ].map((a, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shadow-[0_0_8px] shadow-primary" />
              <div className="flex-1">
                <div className="text-sm">{a.t}</div>
                <div className="text-xs text-muted-foreground">{a.ago}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </UserShell>
  );
}

function StatCard({ label, value, trend, icon }: { label: string; value: string; trend: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface/60 p-5 transition-colors hover:bg-surface">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-[11px] uppercase tracking-wider">{label}</span>
        <span className="grid h-7 w-7 place-items-center rounded-lg border border-hairline text-primary">{icon}</span>
      </div>
      <div className="mt-4 text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-[11px] text-muted-foreground">{trend}</div>
    </div>
  );
}

export function StatusPill({ status }: { status: "confirmed" | "pending" | "cancelled" | "paid" | "refunded" | "active" | "suspended" }) {
  const map: Record<string, string> = {
    confirmed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
    refunded: "bg-muted text-muted-foreground border-hairline",
    suspended: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${map[status]}`}>
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}
