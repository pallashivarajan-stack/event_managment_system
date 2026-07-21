import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/admin-shell";
import { MoreHorizontal } from "lucide-react";
import { users } from "@/lib/mock-data";
import { StatusPill } from "./user.dashboard";

export const Route = createFileRoute("/admin/users")({
  component: UsersAdmin,
  head: () => ({ meta: [{ title: "Users — Lumen Admin" }, { name: "robots", content: "noindex" }] }),
});

function UsersAdmin() {
  return (
    <AdminShell title="Users" subtitle="People who make your events happen.">
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => (
          <div key={u.id} className="rounded-2xl border border-hairline bg-surface/60 p-5 transition-all hover:-translate-y-0.5 hover:border-white/15">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/40 to-primary/10 text-sm font-semibold">{u.avatar}</div>
                <div>
                  <div className="text-sm font-semibold">{u.name}</div>
                  <div className="text-[11px] text-muted-foreground">{u.email}</div>
                </div>
              </div>
              <button className="grid h-8 w-8 place-items-center rounded-lg border border-hairline hover:bg-white/[0.04]">
                <MoreHorizontal className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-5 flex items-center justify-between text-xs">
              <span className="rounded-full border border-hairline bg-background/50 px-2 py-0.5 uppercase tracking-wider text-muted-foreground">{u.role}</span>
              <StatusPill status={u.status} />
            </div>
            <div className="mt-4 border-t border-hairline pt-4 text-[11px] text-muted-foreground">
              Joined {u.joined}
            </div>
            <div className="mt-3 flex gap-1.5">
              <button className="flex-1 rounded-lg border border-hairline px-2 py-1.5 text-[11px] hover:bg-white/[0.04]">Edit</button>
              <button className="flex-1 rounded-lg border border-hairline px-2 py-1.5 text-[11px] hover:bg-white/[0.04]">Suspend</button>
              <button className="flex-1 rounded-lg border border-red-500/20 px-2 py-1.5 text-[11px] text-red-400 hover:bg-red-500/10">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
