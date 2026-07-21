import { createFileRoute } from "@tanstack/react-router";
import { UserShell } from "@/components/layout/user-shell";
import { Camera, Check } from "lucide-react";

export const Route = createFileRoute("/user/profile")({
  component: Profile,
  head: () => ({ meta: [{ title: "Profile — Lumen" }] }),
});

function Profile() {
  return (
    <UserShell>
      <div className="relative overflow-hidden rounded-3xl border border-hairline">
        <div className="h-40 bg-gradient-to-br from-primary/40 via-primary/10 to-transparent" />
        <div className="flex flex-wrap items-end justify-between gap-4 p-6">
          <div className="-mt-16 flex items-end gap-4">
            <div className="grid h-24 w-24 place-items-center rounded-2xl border-4 border-background bg-gradient-to-br from-primary to-primary/40 text-2xl font-bold text-primary-foreground shadow-elevated">
              CH
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Chaitanya</h1>
              <div className="text-sm text-muted-foreground">chaitanya@lumen.dev • Joined Aug 2025</div>
            </div>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-surface/60 px-3.5 py-2 text-xs">
            <Camera className="h-3.5 w-3.5" /> Change cover
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-hairline bg-surface/60 p-6">
          <h2 className="text-base font-semibold">Personal information</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Field label="First name" value="Chaitanya" />
            <Field label="Last name" value="" />
            <Field label="Email" value="chaitanya@lumen.dev" />
            <Field label="Phone" value="+1 (415) 555 0132" />
            <Field label="Organization" value="Lumen" />
            <Field label="City" value="San Francisco" />
          </div>
          <div className="mt-6 flex justify-end">
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
              <Check className="h-3.5 w-3.5" /> Save changes
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
            <h3 className="text-sm font-semibold">Achievements</h3>
            <div className="mt-4 space-y-3">
              {["Early adopter", "10+ events attended", "First hackathon"].map((a) => (
                <div key={a} className="flex items-center gap-3 rounded-xl border border-hairline bg-background/40 p-3 text-sm">
                  <span className="h-2 w-2 rounded-full bg-primary" />{a}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface/60 p-6">
            <h3 className="text-sm font-semibold">Notifications</h3>
            <div className="mt-4 space-y-3">
              {["Event reminders", "New events near me", "Weekly digest"].map((s) => (
                <div key={s} className="flex items-center justify-between text-sm">
                  <span>{s}</span>
                  <div className="relative h-5 w-9 rounded-full bg-primary/70">
                    <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </UserShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <input defaultValue={value} className="h-10 w-full rounded-xl border border-hairline bg-background/40 px-3 text-sm focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20" />
    </label>
  );
}
