import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell, Field } from "@/components/auth/auth-shell";

export const Route = createFileRoute("/user/register")({
  component: Register,
  head: () => ({ meta: [{ title: "Create account — Lumen" }, { name: "robots", content: "noindex" }] }),
});

function Register() {
  const navigate = useNavigate();
  return (
    <AuthShell
      title="Create your account"
      subtitle="Two minutes. No credit card. Start attending."
      side="user"
      footer={<>Already have an account? <Link to="/user/login" className="text-foreground underline underline-offset-4">Sign in</Link></>}
    >
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); navigate({ to: "/user/dashboard" }); }}>
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" placeholder="Amara" />
          <Field label="Last name" placeholder="Okafor" />
        </div>
        <Field label="Email" type="email" placeholder="you@company.com" />
        <Field label="Password" type="password" placeholder="Minimum 8 characters" />
        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" className="mt-0.5 h-3.5 w-3.5 rounded border-hairline bg-transparent" />
          I agree to Lumen's Terms of Service and Privacy Policy.
        </label>
        <button type="submit" className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(78,150,255,0.6)]">
          Create account
        </button>
      </form>
    </AuthShell>
  );
}
