import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/admin-shell";
import { Download } from "lucide-react";
import { useState } from "react";
import { events, revenueSeries } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/reports")({
  component: Reports,
  head: () => ({ meta: [{ title: "Reports — Lumen Admin" }, { name: "robots", content: "noindex" }] }),
});

function Reports() {
  const total = revenueSeries.reduce((s, r) => s + r.v, 0);
  const max = Math.max(...revenueSeries.map((r) => r.v));
  const popular = [...events].sort((a, b) => (b.seats - b.seatsLeft) - (a.seats - a.seatsLeft)).slice(0, 5);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const pts = revenueSeries.map((r, i) => {
    const x = (i / (revenueSeries.length - 1)) * 680 + 10;
    const y = 220 - (r.v / max) * 200;
    return { x, y, m: r.m, v: r.v };
  });
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${path} L${pts[pts.length - 1].x},240 L${pts[0].x},240 Z`;

  return (
    <AdminShell
      title="Reports"
      subtitle="How your platform is performing."
      action={
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface/60 px-3.5 py-2 text-xs"><Download className="h-3.5 w-3.5" /> Export PDF</button>
          <button className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface/60 px-3.5 py-2 text-xs"><Download className="h-3.5 w-3.5" /> Excel</button>
        </div>
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        <BigCard label="Total revenue" value={`$${(total / 1000).toFixed(1)}k`} sub="+18.2% vs prev period" />
        <BigCard label="Total bookings" value="1,248" sub="+124 this month" />
        <BigCard label="Avg. fill rate" value="86%" sub="Across all events" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-hairline bg-surface/60 p-6">
          <h2 className="text-base font-semibold">Revenue by month</h2>
          <svg viewBox="0 0 700 260" className="mt-6 h-64 w-full">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.72 0.19 250)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="oklch(0.72 0.19 250)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#g)" />
            <path d={path} stroke="oklch(0.72 0.19 250)" strokeWidth="2" fill="none" />
            {pts.map((p, i) => {
              const isHovered = hoveredPoint === i;
              return (
                <g
                  key={p.m}
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ cursor: "pointer" }}
                >
                  <line x1={p.x} y1={p.y} x2={p.x} y2={220} stroke="oklch(0.72 0.19 250)" strokeWidth="1" strokeDasharray="4,4" opacity={isHovered ? 0.5 : 0} />
                  <circle cx={p.x} cy={p.y} r={isHovered ? 6 : 3.5} fill="oklch(0.72 0.19 250)" style={{ transition: "r 0.15s ease" }} />
                  <circle cx={p.x} cy={p.y} r="12" fill="transparent" />
                  <text x={p.x} y="235" textAnchor="middle" className="fill-muted-foreground text-[10px]" fontWeight={isHovered ? "600" : "400"}>{p.m}</text>
                  {isHovered && (
                    <g>
                      <rect x={p.x - 36} y={p.y - 38} width="72" height="26" rx="6" fill="oklch(0.2 0.01 250)" stroke="oklch(0.72 0.19 250)" strokeWidth="1" />
                      <text x={p.x} y={p.y - 21} textAnchor="middle" fill="white" fontSize="11" fontWeight="600">
                        ${(p.v / 1000).toFixed(1)}k
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
          <h2 className="text-base font-semibold">Popular events</h2>
          <div className="mt-4 space-y-4">
            {popular.map((e) => {
              const pct = ((e.seats - e.seatsLeft) / e.seats) * 100;
              return (
                <div key={e.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate">{e.title}</span>
                    <span className="text-muted-foreground text-xs">{pct.toFixed(0)}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-hairline">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function BigCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-3 text-4xl font-semibold tracking-tight">{value}</div>
      <div className="mt-2 text-xs text-emerald-400">{sub}</div>
    </div>
  );
}
