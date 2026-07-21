import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/admin-shell";
import { Check, X } from "lucide-react";
import { bookings } from "@/lib/mock-data";
import { StatusPill } from "./user.dashboard";

export const Route = createFileRoute("/admin/bookings")({
  component: BookingsAdmin,
  head: () => ({ meta: [{ title: "Bookings — Lumen Admin" }, { name: "robots", content: "noindex" }] }),
});

function BookingsAdmin() {
  return (
    <AdminShell title="Bookings" subtitle="Approve, reject, and export bookings.">
      <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-surface/60">
        <div className="flex flex-wrap items-center gap-3 border-b border-hairline p-4">
          <input placeholder="Search booking id, email, or event…" className="h-9 min-w-64 flex-1 rounded-xl border border-hairline bg-background/40 px-3 text-sm" />
          <button className="rounded-xl border border-hairline bg-background/40 px-3 py-1.5 text-xs">Export CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-hairline">
                <th className="px-4 py-3 text-left">Booking</th>
                <th className="px-4 py-3 text-left">Event</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Seats</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-hairline last:border-0 hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{b.id}</td>
                  <td className="px-4 py-3 font-medium">{b.eventTitle}</td>
                  <td className="px-4 py-3 text-muted-foreground">{b.date}</td>
                  <td className="px-4 py-3">{b.seats}</td>
                  <td className="px-4 py-3">{b.amount === 0 ? "Free" : `$${b.amount}`}</td>
                  <td className="px-4 py-3"><StatusPill status={b.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1.5">
                      <button className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-medium text-primary-foreground"><Check className="h-3 w-3" /> Approve</button>
                      <button className="inline-flex items-center gap-1 rounded-lg border border-hairline px-2.5 py-1.5 text-[11px]"><X className="h-3 w-3" /> Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
