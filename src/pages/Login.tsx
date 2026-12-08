import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AccountAccessNotice from "@/components/AccountAccessNotice";
import { bookingTarget } from "@/lib/booking";
import { useAuth } from "@/hooks/useAuth";
import { isLocalDemo, supabase } from "@/integrations/supabase/client";
import logo from "@/assets/mr-red-logo-transparent.png";

const embedded = window.frameElement?.id === "mrx-account-frame";
const privacyUrl = import.meta.env.VITE_PRIVACY_POLICY_URL;
const callback = (route: string) => new URL(route, window.location.origin).href;
const inputClass = "mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export default function Login() {
  const { user, roles, loading, isAdmin, accessError } = useAuth();
  const { pathname, search } = useLocation();
  const [bookingSearch] = useState(() => (new URLSearchParams(search).has("continue") ? search : "") || sessionStorage.getItem("mrx-booking-continue") || "");
  const next = bookingTarget(bookingSearch);
  const navigate = useNavigate();
  const recovery = pathname === "/reset-password";
  const signup = pathname === "/signup";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [authHashError, setAuthHashError] = useState("");

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const queryParams = new URLSearchParams(search);
    const errMsg =
      hashParams.get("error_description") ||
      hashParams.get("error") ||
      queryParams.get("error_description") ||
      queryParams.get("error");
    if (errMsg) {
      setAuthHashError(errMsg.replace(/\+/g, " "));
    }
  }, [search]);

  useEffect(() => {
    if (!recovery && !loading && user && roles.length > 0) {
      sessionStorage.removeItem("mrx-booking-continue");
      const destination = isAdmin ? "/admin" : next;
      if (embedded) window.parent.location.assign("/portal" + destination);
      else navigate(destination, { replace: true });
    }
  }, [recovery, loading, user, roles, isAdmin, navigate, next]);

  useEffect(() => {
    if (!embedded || recovery) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") window.frameElement?.closest("dialog")?.close();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [recovery]);

  useEffect(() => {
    if (embedded || recovery || loading || user || window.location.hash || authHashError) return;
    const from = document.referrer ? new URL(document.referrer) : null;
    const host = from?.origin === location.origin && !from.pathname.startsWith("/portal") && !/^\/(login|signup|reset-password)\/?$/.test(from.pathname)
      ? from : new URL("/", location.origin);
    host.searchParams.set("account", signup ? "signup" : "login");
    if (search) host.searchParams.set("accountQuery", search);
    window.location.replace(host.href);
  }, [loading, user, recovery, signup, search, authHashError]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!supabase) return;
    if ((signup || recovery) && (password.length < 8 || !/[a-z]/i.test(password) || !/[0-9]/.test(password))) {
      toast.error("Use at least eight characters, including a letter and a number.");
      return;
    }
    setBusy(true);
    try {
      if (recovery) {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        toast.success("Password updated.");
        navigate("/login", { replace: true });
      } else if (signup) {
        if (next !== "/dashboard") sessionStorage.setItem("mrx-booking-continue", bookingSearch);
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(), password, options: { emailRedirectTo: callback("/portal/login") },
        });
        if (error) throw error;
        if (!data.session) {
          toast.success("Check your email to confirm your account.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (!supabase) return;
    if (!email.trim()) { toast.error("Enter your email address first."); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: callback("/portal/reset-password") });
      if (error) throw error;
      toast.success("If an account exists, a reset link will be sent.");
    } catch {
      toast.error("The reset request could not be sent. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    if (!supabase) return;
    if (next !== "/dashboard") sessionStorage.setItem("mrx-booking-continue", bookingSearch);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google", options: { redirectTo: callback("/"), skipBrowserRedirect: embedded },
    });
    if (error) {
      toast.error(
        /unsupported provider|not enabled/i.test(error.message)
          ? "Google sign-in is not enabled yet. Use email and password."
          : error.message
      );
    }
    else if (embedded && data.url) window.parent.location.assign(data.url);
  }

  if (loading) return <main className="p-8" role="status">Loading your account...</main>;
  if (recovery && !user) return <main className="p-8">This reset link is invalid or expired. <Link className="underline" to="/login">Request a new link</Link>.</main>;
  if (user && (accessError || (!recovery && !roles.length))) return <AccountAccessNotice />;
  return (
    <main className={embedded ? "min-h-screen bg-card px-5 py-7 text-foreground" : "grid min-h-screen place-items-center bg-background p-4 text-foreground"}>
      <section className={embedded ? "mx-auto w-full max-w-md space-y-4 px-2" : "w-full max-w-md space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"}>
        <img src={logo} alt="Mr Red OSB Service" className="mx-auto h-auto w-24" />
        <h1 className="text-center font-display text-2xl font-bold">
          {recovery ? "Set a new password" : signup ? "Create an account" : "Welcome back"}
        </h1>
        {!signup && !recovery && <p className="text-center text-sm text-muted-foreground">Sign in to manage your bookings and vehicles.</p>}
        {isLocalDemo && <p role="status" className="rounded-lg border border-border bg-muted/40 p-2.5 text-xs text-muted-foreground">Local preview mode: enter any email &amp; password to test Customer sign-in, or <span className="font-medium text-foreground">admin@mrred.local</span> for Admin.</p>}
        {authHashError && <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs text-destructive">{authHashError}</p>}
        {!supabase && <p role="status" className="text-sm text-muted-foreground">Account access is unavailable until this site connects to its service.</p>}
        <form className="space-y-4" onSubmit={submit}>
          {!recovery && <label className="block">Email address
            <input disabled={!supabase} className={inputClass} type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required />
          </label>}
          <label className="block">Password
            <input disabled={!supabase} className={inputClass} type="password" autoComplete={signup || recovery ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} minLength={signup || recovery ? 8 : undefined} required />
          </label>
          {signup && privacyUrl && <p className="text-sm">Read our <a className="underline" href={privacyUrl}>privacy policy</a> before creating an account.</p>}
          <button className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-50" type="submit" disabled={busy || !supabase}>
            {busy ? "Please wait..." : recovery ? "Update password" : signup ? "Create account" : "Sign in"}
          </button>
          {!signup && !recovery && <button type="button" className="text-sm underline disabled:opacity-50" onClick={reset} disabled={busy || !supabase}>Forgot password?</button>}
        </form>
        {!recovery && <Link className="block text-sm underline" to={{ pathname: signup ? "/login" : "/signup", search }}>{signup ? "Back to sign in" : "Create an account"}</Link>}
        {!recovery && import.meta.env.VITE_ENABLE_GOOGLE_SIGN_IN !== "false" &&
          <button type="button" className="rounded-lg border border-border px-4 py-2" onClick={google} disabled={!supabase || busy}>Continue with Google</button>}
        {!embedded && <a href="/" className="block text-sm underline">Back to the website</a>}
      </section>
    </main>
  );
}
