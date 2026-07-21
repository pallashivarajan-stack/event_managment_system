import { createFileRoute } from "@tanstack/react-router";
import { UserShell } from "@/components/layout/user-shell";
import { Download, MoreHorizontal, X } from "lucide-react";
import { bookings } from "@/lib/mock-data";
import { StatusPill } from "./user.dashboard";

export const Route = createFileRoute("/user/bookings")({
  component: MyBookings,
  head: () => ({ meta: [{ title: "My Bookings — Lumen" }] }),
});

function MyBookings() {
  return (
    <UserShell title="My bookings">
      <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-surface/60">
        <div className="flex items-center justify-between border-b border-hairline p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-full border border-hairline bg-background/50 px-2.5 py-1">All ({bookings.length})</span>
            <span className="rounded-full border border-hairline bg-background/50 px-2.5 py-1">Confirmed</span>
            <span className="rounded-full border border-hairline bg-background/50 px-2.5 py-1">Cancelled</span>
          </div>
          <input placeholder="Search booking id…" className="h-9 w-56 rounded-xl border border-hairline bg-background/40 px-3 text-sm" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-surface/80 text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <Th>Booking</Th>
                <Th>Event</Th>
                <Th>Date</Th>
                <Th>Seats</Th>
                <Th>Amount</Th>
                <Th>Status</Th>
                <Th>Payment</Th>
                <Th align="right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t border-hairline transition-colors hover:bg-white/[0.02]">
                  <Td className="font-mono text-xs text-muted-foreground">{b.id}</Td>
                  <Td className="font-medium">{b.eventTitle}</Td>
                  <Td>{b.date}</Td>
                  <Td>{b.seats}</Td>
                  <Td>{b.amount === 0 ? "Free" : `$${b.amount}`}</Td>
                  <Td><StatusPill status={b.status} /></Td>
                  <Td><StatusPill status={b.paymentStatus} /></Td>
                  <Td align="right">
                    <div className="flex justify-end gap-1">
                      <button className="grid h-8 w-8 place-items-center rounded-lg border border-hairline hover:bg-white/[0.04]"><Download className="h-3.5 w-3.5" /></button>
                      <button className="grid h-8 w-8 place-items-center rounded-lg border border-hairline hover:bg-white/[0.04]"><X className="h-3.5 w-3.5" /></button>
                      <button className="grid h-8 w-8 place-items-center rounded-lg border border-hairline hover:bg-white/[0.04]"><MoreHorizontal className="h-3.5 w-3.5" /></button>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </UserShell>
  );
}

function Th({ children, align }: { children: React.ReactNode; align?: "right" }) {
  return <th className={`px-4 py-3 font-medium ${align === "right" ? "text-right" : "text-left"}`}>{children}</th>;
}
function Td({ children, align, className = "" }: { children: React.ReactNode; align?: "right"; className?: string }) {
  return <td className={`px-4 py-4 ${align === "right" ? "text-right" : "text-left"} ${className}`}>{children}</td>;
}
