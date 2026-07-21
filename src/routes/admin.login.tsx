import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AuthShell, Field } from "@/components/auth/auth-shell";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
  head: () => ({ meta: [{ title: "Admin Sign in — Lumen" }, { name: "robots", content: "noindex" }] }),
});

function AdminLogin() {
  const navigate = useNavigate();
  return (
    <AuthShell
      title="Admin sign in"
      subtitle="Protected area. Credentials are scoped to organizer roles."
      side="admin"
    >
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); navigate({ to: "/admin/dashboard" }); }}>
        <Field label="Admin email" type="email" placeholder="admin@lumen.co" />
        <Field label="Password" type="password" placeholder="••••••••" />
        <div className="flex items-center justify-between text-xs">
          <label className="inline-flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="h-3.5 w-3.5 rounded border-hairline bg-transparent" />
            Trust this device
          </label>
          <a href="#" className="text-muted-foreground hover:text-foreground">Forgot?</a>
        </div>
        <button type="submit" className="h-11 w-full rounded-xl bg-foreground text-sm font-semibold text-background transition-transform hover:scale-[1.01]">
          Enter admin
        </button>
      </form>
    </AuthShell>
  );
}
