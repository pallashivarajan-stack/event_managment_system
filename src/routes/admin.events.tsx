import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/admin-shell";
import { Copy, Edit, Eye, ImagePlus, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { events, type EventCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/events")({
  component: ManageEvents,
  head: () => ({ meta: [{ title: "Manage Events — Lumen" }, { name: "robots", content: "noindex" }] }),
});

function ManageEvents() {
  const [newEventOpen, setNewEventOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", category: "Conference" as EventCategory, date: "", venue: "", city: "", seats: "", price: "" });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
  }

  return (
    <AdminShell
      title="Events"
      subtitle="Publish, edit, and monitor every event."
      action={
        <button
          onClick={() => setNewEventOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(78,150,255,0.6)] transition-all hover:shadow-[0_10px_50px_-10px_rgba(78,150,255,0.8)] hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> New event
        </button>
      }
    >
      <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-surface/60">
        <div className="flex flex-wrap items-center gap-3 border-b border-hairline p-4">
          <input placeholder="Search events…" className="h-9 flex-1 min-w-52 rounded-xl border border-hairline bg-background/40 px-3 text-sm" />
          <select className="h-9 rounded-xl border border-hairline bg-background/40 px-3 text-xs">
            <option>All categories</option>
          </select>
          <select className="h-9 rounded-xl border border-hairline bg-background/40 px-3 text-xs">
            <option>All statuses</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-hairline">
                <th className="px-4 py-3 text-left font-medium">Event</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">Date</th>
                <th className="px-4 py-3 text-left font-medium">Venue</th>
                <th className="px-4 py-3 text-left font-medium">Seats</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id} className="border-b border-hairline last:border-0 hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={e.image} alt="" className="h-10 w-16 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <div className="truncate font-medium">{e.title}</div>
                        <div className="text-[11px] text-muted-foreground">{e.organizer}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="rounded-full border border-hairline bg-background/50 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{e.category}</span></td>
                  <td className="px-4 py-3 text-muted-foreground">{e.date}</td>
                  <td className="px-4 py-3 text-muted-foreground">{e.city}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 rounded-full bg-hairline">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${((e.seats - e.seatsLeft) / e.seats) * 100}%` }} />
                      </div>
                      <span className="text-[11px] text-muted-foreground">{e.seats - e.seatsLeft}/{e.seats}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-400"><span className="h-1 w-1 rounded-full bg-current" />Live</span></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <IconBtn><Eye className="h-3.5 w-3.5" /></IconBtn>
                      <IconBtn><Edit className="h-3.5 w-3.5" /></IconBtn>
                      <IconBtn><Copy className="h-3.5 w-3.5" /></IconBtn>
                      <IconBtn danger><Trash2 className="h-3.5 w-3.5" /></IconBtn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

function IconBtn({ children, danger }: { children: React.ReactNode; danger?: boolean }) {
  return (
    <button className={`grid h-8 w-8 place-items-center rounded-lg border border-hairline hover:bg-white/[0.04] ${danger ? "hover:text-red-400" : ""}`}>{children}</button>
  );
}
