import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell, Field } from "@/components/auth/auth-shell";

export const Route = createFileRoute("/user/login")({
  component: UserLogin,
  head: () => ({ meta: [{ title: "User Sign in — Lumen" }, { name: "robots", content: "noindex" }] }),
});

function UserLogin() {
  const navigate = useNavigate();
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to see your events, tickets, and profile."
      side="user"
      footer={
        <>New to Lumen? <Link to="/user/register" className="text-foreground underline underline-offset-4">Create account</Link></>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => { e.preventDefault(); navigate({ to: "/user/dashboard" }); }}
      >
        <Field label="Email" type="email" placeholder="you@company.com" />
        <Field label="Password" type="password" placeholder="••••••••" />
        <div className="flex items-center justify-between text-xs">
          <label className="inline-flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="h-3.5 w-3.5 rounded border-hairline bg-transparent" />
            Remember me
          </label>
          <a href="#" className="text-muted-foreground hover:text-foreground">Forgot password?</a>
        </div>
        <button type="submit" className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(78,150,255,0.6)] transition-transform hover:scale-[1.01]">
          Sign in
        </button>
        <div className="relative py-1 text-center">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-hairline" />
          <span className="relative bg-surface px-2 text-[10px] uppercase tracking-wider text-muted-foreground">or</span>
        </div>
        <button type="button" className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-background/40 text-sm">
          <GoogleIcon /> Continue with Google
        </button>
      </form>
    </AuthShell>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.5 1.3 8.9 3.5l6.6-6.6C35.3 2.7 30 .5 24 .5 14.6.5 6.4 6 2.5 14l7.7 6c1.9-5.6 7-9.5 13.8-9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.7-.1-3-.4-4.3H24v8.1h12.7c-.3 2.2-2.2 5.6-6.4 7.9l7.3 5.7c4.3-4 7-9.9 7-16.4z"/><path fill="#FBBC05" d="M10.3 28.5c-.5-1.4-.8-2.9-.8-4.5s.3-3.1.8-4.5l-7.7-6C1 16.6 0 20.2 0 24s1 7.4 2.6 10.5l7.7-6z"/><path fill="#34A853" d="M24 47.5c6 0 11.3-2 15-5.4l-7.3-5.7c-2 1.4-4.6 2.4-7.7 2.4-6.8 0-12.6-4.5-14.5-10.8l-7.7 6C6.4 41.9 14.6 47.5 24 47.5z"/></svg>
  );
}
