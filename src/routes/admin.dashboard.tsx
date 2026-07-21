import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/admin-shell";
import { ArrowUpRight, CalendarDays, DollarSign, ImagePlus, Plus, TrendingUp, Users } from "lucide-react";
import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { bookings, events, revenueSeries, users, type EventCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/dashboard")({
  component: Overview,
  head: () => ({ meta: [{ title: "Admin Overview — Lumen" }, { name: "robots", content: "noindex" }] }),
});

function Overview() {
  const total = revenueSeries.reduce((s, r) => s + r.v, 0);
  const max = Math.max(...revenueSeries.map((r) => r.v));
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [newEventOpen, setNewEventOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", category: "Conference" as EventCategory, date: "", venue: "", city: "", seats: "", price: "" });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  function handleCreateEvent() {
    if (!newEvent.title.trim()) return;
    setNewEventOpen(false);
    setNewEvent({ title: "", category: "Conference", date: "", venue: "", city: "", seats: "", price: "" });
    setImagePreview(null);
    navigate({ to: "/admin/events" });
  }

  const chartW = 680;
  const chartH = 200;
  const padL = 10;
  const padR = 10;
  const padB = 30;
  const pts = revenueSeries.map((r, i) => ({
    x: padL + (i / (revenueSeries.length - 1)) * (chartW - padL - padR),
    y: padB + chartH - (r.v / max) * chartH,
    m: r.m,
    v: r.v,
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${chartH + padB} L${pts[0].x},${chartH + padB} Z`;
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((pct) => ({
    y: padB + chartH - pct * chartH,
    label: `$${((max * pct) / 1000).toFixed(0)}k`,
  }));

  return (
    <AdminShell
      title="Overview"
      subtitle="Everything you're running, at a glance."
      action={
        <button
          onClick={() => setNewEventOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(78,150,255,0.6)] transition-all hover:shadow-[0_10px_50px_-10px_rgba(78,150,255,0.8)] hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> New event
        </button>
      }
    >
      <div className="grid gap-4 md:grid-cols-4">
        <Kpi label="Revenue" value={`$${(total / 1000).toFixed(1)}k`} delta="+18.2%" icon={<DollarSign className="h-4 w-4" />} />
        <Kpi label="Events" value={String(events.length)} delta="+2 this month" icon={<CalendarDays className="h-4 w-4" />} />
        <Kpi label="Bookings" value="1,248" delta="+12.4%" icon={<TrendingUp className="h-4 w-4" />} />
        <Kpi label="Users" value={String(users.length * 42)} delta="+64 new" icon={<Users className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-hairline bg-surface/60 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Revenue</h2>
              <p className="text-xs text-muted-foreground">Last 7 months</p>
            </div>
            <div className="text-2xl font-semibold">${(total / 1000).toFixed(1)}k</div>
          </div>
          <div className="mt-8">
            <svg viewBox={`0 0 ${chartW} ${chartH + padB + 10}`} className="h-64 w-full">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.72 0.19 250)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="oklch(0.72 0.19 250)" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {gridLines.map((g, i) => (
                <g key={i}>
                  <line x1={padL} y1={g.y} x2={chartW - padR} y2={g.y} stroke="oklch(0.5 0.01 250)" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.3" />
                  <text x={padL - 2} y={g.y + 3} textAnchor="end" fill="oklch(0.55 0.01 250)" fontSize="9">{g.label}</text>
                </g>
              ))}

              <path d={areaPath} fill="url(#areaGrad)" />
              <path d={linePath} stroke="oklch(0.72 0.19 250)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

              {pts.map((p, i) => {
                const isH = hoveredBar === i;
                return (
                  <g
                    key={p.m}
                    onMouseEnter={() => setHoveredBar(i)}
                    onMouseLeave={() => setHoveredBar(null)}
                    style={{ cursor: "pointer" }}
                  >
                    <line x1={p.x} y1={p.y} x2={p.x} y2={padB + chartH} stroke="oklch(0.72 0.19 250)" strokeWidth="1" strokeDasharray="3,3" opacity={isH ? 0.4 : 0} style={{ transition: "opacity 0.15s" }} />
                    <circle cx={p.x} cy={p.y} r={isH ? 7 : 0} fill="oklch(0.72 0.19 250)" opacity={isH ? 0.15 : 0} style={{ transition: "all 0.15s" }} />
                    <circle cx={p.x} cy={p.y} r={isH ? 5 : 3} fill="oklch(0.72 0.19 250)" stroke="oklch(0.15 0.01 250)" strokeWidth={isH ? 2 : 0} style={{ transition: "all 0.15s" }} filter={isH ? "url(#glow)" : undefined} />
                    <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
                    <text x={p.x} y={padB + chartH + 16} textAnchor="middle" fill={isH ? "oklch(0.85 0.01 250)" : "oklch(0.55 0.01 250)"} fontSize="10" fontWeight={isH ? "600" : "400"} style={{ transition: "fill 0.15s" }}>{p.m}</text>
                    {isH && (
                      <g style={{ animation: "fadeIn 0.12s ease-out" }}>
                        <rect x={p.x - 38} y={p.y - 42} width="76" height="28" rx="8" fill="oklch(0.18 0.02 250)" stroke="oklch(0.72 0.19 250)" strokeWidth="1" />
                        <text x={p.x} y={p.y - 24} textAnchor="middle" fill="white" fontSize="12" fontWeight="600">${(p.v / 1000).toFixed(1)}k</text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent activity</h2>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="mt-5 space-y-4">
            {[
              { t: "New booking on Frontiers 2026", ago: "2m ago" },
              { t: "Kenji W. registered", ago: "12m ago" },
              { t: "Neon Nights sold 40 tickets", ago: "1h ago" },
              { t: "Refund processed for BK-8712", ago: "3h ago" },
              { t: "New event published", ago: "1d ago" },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <div className="flex-1">
                  <div className="text-sm">{a.t}</div>
                  <div className="text-[11px] text-muted-foreground">{a.ago}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
          <h2 className="text-base font-semibold">Upcoming events</h2>
          <div className="mt-4 divide-y divide-hairline">
            {events.slice(0, 4).map((e) => (
              <div key={e.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                <img src={e.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{e.title}</div>
                  <div className="text-[11px] text-muted-foreground">{e.date} • {e.city}</div>
                </div>
                <div className="text-xs text-primary">{e.seatsLeft} left</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
          <h2 className="text-base font-semibold">Pending approvals</h2>
          <div className="mt-4 space-y-3">
            {bookings.filter((b) => b.status === "pending").map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-xl border border-hairline bg-background/40 p-3">
                <div className="min-w-0">
                  <div className="truncate text-sm">{b.eventTitle}</div>
                  <div className="text-[11px] text-muted-foreground">{b.id} • {b.seats} seats</div>
                </div>
                <div className="flex gap-1.5">
                  <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">Approve</button>
                  <button className="rounded-lg border border-hairline px-3 py-1.5 text-xs">Reject</button>
                </div>
              </div>
            ))}
            {!bookings.some((b) => b.status === "pending") && (
              <div className="text-sm text-muted-foreground">Nothing waiting on you. Nice.</div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={newEventOpen} onOpenChange={setNewEventOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create new event</DialogTitle>
            <DialogDescription>Fill in the details to publish a new event.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <label className="text-sm font-medium">Event image</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="mt-1.5 flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-hairline bg-background/40 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="h-full w-full rounded-xl object-cover" />
                ) : (
                  <>
                    <ImagePlus className="mb-2 h-8 w-8 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Click to upload event image</span>
                  </>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </div>
            <div>
              <label className="text-sm font-medium">Title</label>
              <input
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                placeholder="Event name"
                className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Category</label>
                <select
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value as EventCategory })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm"
                >
                  {["Conference", "Workshop", "Hackathon", "Networking", "Concert", "Meetup"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Date</label>
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Venue</label>
                <input
                  value={newEvent.venue}
                  onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                  placeholder="Venue name"
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="text-sm font-medium">City</label>
                <input
                  value={newEvent.city}
                  onChange={(e) => setNewEvent({ ...newEvent, city: e.target.value })}
                  placeholder="City"
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Total seats</label>
                <input
                  type="number"
                  value={newEvent.seats}
                  onChange={(e) => setNewEvent({ ...newEvent, seats: e.target.value })}
                  placeholder="0"
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Price ($)</label>
                <input
                  type="number"
                  value={newEvent.price}
                  onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })}
                  placeholder="0"
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <button
              onClick={() => setNewEventOpen(false)}
              className="rounded-xl border border-hairline px-4 py-2 text-sm font-medium hover:bg-white/[0.04] cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateEvent}
              className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-110 cursor-pointer"
            >
              Create event
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}

function Kpi({ label, value, delta, icon }: { label: string; value: string; delta: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface/60 p-5">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-[11px] uppercase tracking-wider">{label}</span>
        <span className="grid h-7 w-7 place-items-center rounded-lg border border-hairline text-primary">{icon}</span>
      </div>
      <div className="mt-4 text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-[11px] text-emerald-400">{delta}</div>
    </div>
  );
}
