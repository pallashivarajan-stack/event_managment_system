import { Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles } from "lucide-react";
import { type ReactNode } from "react";

export function AuthShell({
  title,
  subtitle,
  side = "user",
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  side?: "user" | "admin";
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-background text-foreground lg:grid lg:grid-cols-2">
      {/* Illustration side */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute -right-20 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px]" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold tracking-tight">Lumen</span>
          </Link>

          <div className="max-w-md">
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {side === "admin" ? "Organizer control" : "Attendee portal"}
            </div>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight">
              {side === "admin"
                ? "Run every event with the calm of a seasoned team."
                : "Discover events worth showing up for."}
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              {side === "admin"
                ? "Publish, approve, and analyze — all in one immaculate workspace."
                : "Curated conferences, workshops, hackathons and meetups. Booked in seconds."}
            </p>

            <div className="mt-8 space-y-3">
              {(side === "admin"
                ? ["Approve or reject bookings instantly", "Realtime revenue analytics", "Bulk actions on users & events"]
                : ["One-tap booking with QR tickets", "Personalized event feed", "Never miss what matters near you"]
              ).map((l) => (
                <div key={l} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
                  {l}
                </div>
              ))}
            </div>
          </div>

          <div className="text-xs text-muted-foreground">© 2026 Lumen Events</div>
        </div>
      </div>

      {/* Form side */}
      <div className="relative flex min-h-screen items-center justify-center p-6 lg:p-12">
        <Link to="/login" className="absolute left-6 top-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground lg:hidden">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </Link>
        <div className="w-full max-w-sm">
          <div className="glass rounded-3xl p-8 shadow-elevated">
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {side === "admin" ? "Admin Portal" : "User Portal"}
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-7">{children}</div>
          </div>
          {footer && <div className="mt-5 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

export function Field({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-hairline bg-background/40 px-3.5 text-sm placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}
