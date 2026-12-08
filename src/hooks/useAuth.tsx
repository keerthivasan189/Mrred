import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];
type Profile = Database["public"]["Tables"]["profiles"]["Row"];
interface Account {
  userId: string;
  profile: Profile | null;
  roles: AppRole[];
  rolesFailed: boolean;
}

const AuthContext = createContext<ReturnType<typeof usePortalAuth> | undefined>(undefined);

function usePortalAuth() {
  const [session, setSession] = useState<Session | null>(supabase ? undefined : null);
  const [account, setAccount] = useState<Account>();
  const [revision, setRevision] = useState(0);
  const user = session?.user ?? null;
  const userId = user?.id;

  useEffect(() => {
    if (!supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) { setAccount(undefined); return; }
    let current = true;
    Promise.all([
      supabase.from("profiles").select("*").eq("user_id", userId).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", userId),
    ]).then(([profile, roles]) => {
      if (current) setAccount({
        userId, profile: profile.data, roles: roles.data?.map(row => row.role) ?? [],
        rolesFailed: Boolean(roles.error),
      });
    }).catch(() => {
      if (current) setAccount({ userId, profile: null, roles: [], rolesFailed: true });
    });
    return () => { current = false; };
  }, [userId, revision]);

  const refreshProfile = useCallback(async () => { setRevision(value => value + 1); }, []);
  const retryAccess = useCallback(() => {
    setAccount(undefined);
    setRevision(value => value + 1);
  }, []);
  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) toast.error("Sign-out failed. Please try again.");
  }, []);

  const active = account?.userId === userId ? account : undefined;
  const roles = active?.roles ?? [];
  return {
    session: session ?? null, user, roles, profile: active?.profile ?? null,
    loading: session === undefined || Boolean(userId && !active),
    accessError: active?.rolesFailed ?? false,
    isAdmin: roles.includes("staff") || roles.includes("super_admin"),
    isSuperAdmin: roles.includes("super_admin"),
    isCustomer: roles.includes("customer"),
    signOut, refreshProfile, retryAccess,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = usePortalAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
