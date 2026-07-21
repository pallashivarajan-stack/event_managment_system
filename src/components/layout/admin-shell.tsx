import { Link, useRouterState } from "@tanstack/react-router";
import { BarChart3, Bell, CalendarDays, LayoutDashboard, LogOut, Search, Settings, ShieldCheck, Tag, Ticket, Users } from "lucide-react";
import { type ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV = [
  { to: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/events", label: "Events", icon: CalendarDays },
  { to: "/admin/bookings", label: "Bookings", icon: Ticket },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/categories", label: "Categories", icon: Tag },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
] as const;

export function AdminShell({ children, title, subtitle, action }: { children: ReactNode; title?: string; subtitle?: string; action?: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-hairline bg-sidebar/70 backdrop-blur-xl lg:flex">
        <div className="flex h-16 items-center gap-2 px-6">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-background">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight">Lumen</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Admin</span>
          </div>
        </div>
        <nav className="mt-4 flex-1 space-y-1 px-3">
          {NAV.map(({ to, label, icon: Icon }) => {
            const active = pathname === to || pathname.startsWith(to + "/");
            return (
              <Link
                key={to}
                to={to}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                  active
                    ? "bg-white/[0.06] text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-hairline p-3">
          <Link to="/login" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/[0.04] hover:text-foreground">
            <LogOut className="h-4 w-4" />
            Sign out
          </Link>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-hairline bg-background/70 px-4 backdrop-blur-xl md:px-8">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search anything…" className="h-10 w-full rounded-xl border border-hairline bg-surface/60 pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-hairline bg-surface/60 hover:bg-surface">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-primary" />
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-xl border border-hairline bg-surface/60 hover:bg-surface">
              <Settings className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <div className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-foreground to-muted-foreground text-xs font-semibold text-background">
              CH
            </div>
          </div>
        </header>

        {(title || action) && (
          <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-8 md:px-8">
            <div className="min-w-0">
              {title && <h1 className="truncate text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>}
              {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        <main className="px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
