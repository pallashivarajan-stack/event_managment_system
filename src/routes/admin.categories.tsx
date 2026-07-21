import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/admin-shell";
import { Plus } from "lucide-react";
import { categories } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/categories")({
  component: CategoriesAdmin,
  head: () => ({ meta: [{ title: "Categories — Lumen Admin" }, { name: "robots", content: "noindex" }] }),
});

function CategoriesAdmin() {
  return (
    <AdminShell
      title="Categories"
      subtitle="Group events into the shapes that matter to you."
      action={
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"><Plus className="h-4 w-4" /> Add category</button>
      }
    >
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {categories.map((c) => (
          <div key={c.name} className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/60 p-6 transition-all hover:-translate-y-0.5 hover:border-white/15">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-80 opacity-40" />
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-hairline bg-background text-2xl">{c.icon}</div>
              <div className="mt-5 text-lg font-semibold">{c.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">{c.count} events</div>
              <div className="mt-6 flex gap-2">
                <button className="rounded-lg border border-hairline px-3 py-1.5 text-xs hover:bg-white/[0.04]">Edit</button>
                <button className="rounded-lg border border-hairline px-3 py-1.5 text-xs hover:bg-white/[0.04]">View events</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
