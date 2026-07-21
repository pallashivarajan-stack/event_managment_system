import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, Mail, Lock, TrendingUp, Target, Zap } from "lucide-react";
import roiBubble from "@/assets/roi-bubble.svg";
import { ThemeToggle } from "@/components/theme-toggle";

type Tab = "user" | "admin";

export const Route = createFileRoute("/login")({
  component: AuthPage,
  head: () => ({ meta: [{ title: "Sign in — Lumen" }] }),
});

function AuthPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [focused, setFocused] = useState<"email" | "password" | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (tab === "admin") {
        navigate({ to: "/admin/dashboard" });
      } else {
        navigate({ to: "/user/dashboard" });
      }
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground lg:grid lg:grid-cols-[1.05fr_1fr] xl:grid-cols-[1.15fr_1fr]">
      <ShowcasePanel />
      <div className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 lg:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-60 blur-3xl lg:hidden"
          style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 22%, transparent), transparent)" }}
        />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[420px]"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.img
                src={roiBubble}
                alt=""
                className="size-10 rounded-xl ring-1 ring-border"
                whileHover={{ rotate: -6, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
              />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  EVENT MANAGEMENT
                </p>
                <Link to="/" className="text-[11px] text-muted-foreground hover:text-foreground">
                  ← Back home
                </Link>
              </div>
            </div>
            <ThemeToggle />
          </div>

          {/* User / Admin tabs */}
          <div className="mt-8 flex items-center gap-1 rounded-full border border-border bg-muted/40 p-1 text-xs font-medium">
            {(["user", "admin"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => { setTab(t); setEmail(""); setPassword(""); }}
                className="relative flex-1 rounded-full px-3 py-1.5 transition-colors"
              >
                {tab === t && (
                  <motion.span
                    layoutId="role-tab-pill"
                    className="absolute inset-0 rounded-full bg-card shadow-sm ring-1 ring-border"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative capitalize ${tab === t ? "text-foreground" : "text-muted-foreground"}`}>
                  {t === "user" ? "User" : "Admin"}
                </span>
              </button>
            ))}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-7 text-balance text-[28px] font-bold leading-[1.1] tracking-tight sm:text-3xl"
          >
            {tab === "admin" ? "Enter the admin panel." : "Access your dashboard."}
          </motion.h1>

          <form onSubmit={handleSubmit} className="mt-7 space-y-3.5">
            <Field
              icon={<Mail className="size-4" />}
              label={tab === "admin" ? "Admin Email" : "Email"}
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
              focused={focused === "email"}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
            />
            <Field
              icon={<Lock className="size-4" />}
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              minLength={6}
              focused={focused === "password"}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused(null)}
            />

            <motion.button
              type="submit"
              disabled={busy}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-primary)] ring-1 ring-white/20 backdrop-blur-md transition-shadow hover:shadow-lg disabled:opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, color-mix(in oklab, var(--primary) 92%, white 8%) 0%, color-mix(in oklab, var(--primary) 75%, black 20%) 100%)",
              }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/25 to-transparent"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              {busy ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Working…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {tab === "admin" ? "Enter admin panel" : "Sign in"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
            {tab === "admin"
              ? "Protected area. Credentials are scoped to organizer roles."
              : "By continuing you agree to a private, single-user workspace."}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────── Animated input ─────────── */

function Field({
  icon, label, type, value, onChange, autoComplete, minLength, focused, onFocus, onBlur,
}: {
  icon: React.ReactNode;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  minLength?: number;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const filled = value.length > 0;
  return (
    <div className="group relative">
      <motion.div
        animate={{
          borderColor: focused
            ? "color-mix(in oklab, var(--primary) 55%, var(--border))"
            : "var(--border)",
          boxShadow: focused
            ? "0 0 0 4px color-mix(in oklab, var(--primary) 14%, transparent)"
            : "0 0 0 0px transparent",
        }}
        transition={{ duration: 0.18 }}
        className="relative flex items-center rounded-full border bg-card px-1.5"
      >
        <span
          className={`pl-3 transition-colors ${focused || filled ? "text-foreground" : "text-muted-foreground"}`}
          aria-hidden
        >
          {icon}
        </span>
        <div className="relative flex-1">
          <motion.label
            initial={false}
            animate={{
              y: focused || filled ? -10 : 8,
              scale: focused || filled ? 0.78 : 1,
              color: focused
                ? "color-mix(in oklab, var(--primary) 80%, var(--foreground))"
                : "var(--muted-foreground)",
            }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="pointer-events-none absolute left-3 top-2.5 origin-left font-mono text-[11px] uppercase tracking-[0.2em]"
          >
            {label}
          </motion.label>
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            autoComplete={autoComplete}
            minLength={minLength}
            required
            className="block w-full bg-transparent px-3 pb-2 pt-5 text-sm text-foreground outline-none"
          />
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────── Left showcase panel ─────────── */

function ShowcasePanel() {
  return (
    <div
      className="relative hidden overflow-hidden lg:block"
      style={{ background: "var(--gradient-results)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(120% 80% at 30% 20%, black 30%, transparent 75%)",
        }}
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-16 top-24 size-72 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--primary) 55%, transparent)" }}
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 22, 0], x: [0, -14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 right-0 size-80 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--metric-accent) 40%, transparent)" }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between p-10 text-white xl:p-14">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] opacity-80">
            LUMEN EVENT PLATFORM
          </span>
        </div>

        <div className="space-y-10">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-[44px] font-bold leading-[1.02] tracking-tight xl:text-[56px]"
          >
            One platform.
            <br />
            Every event. <span className="italic text-white/70">Total control.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-[15px] leading-relaxed text-white/65"
          >
            Powerful event management for organizers who demand excellence.
          </motion.p>

          <div className="grid grid-cols-3 gap-3">
            <Stat icon={<TrendingUp className="size-3.5" />} label="Growth" value="+340%" delay={0.3} />
            <Stat icon={<Target className="size-3.5" />} label="Events" value="12K+" delay={0.4} />
            <Stat icon={<Zap className="size-3.5" />} label="Uptime" value="99.9%" delay={0.5} />
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.24em] text-white/45">
          <span>Private workspace</span>
          <span>RLS · scoped to you</span>
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon, label, value, delay,
}: { icon: React.ReactNode; label: string; value: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
    >
      <div className="flex items-center gap-1.5 text-white/55">
        {icon}
        <span className="font-mono text-[9px] uppercase tracking-[0.22em]">{label}</span>
      </div>
      <div className="mt-2 text-xl font-bold tracking-tight">{value}</div>
    </motion.div>
  );
}
