import { Navigate, useLocation } from "react-router-dom";
import AccountAccessNotice from "./AccountAccessNotice";
import { useAuth } from "@/hooks/useAuth";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

interface Props {
  children: React.ReactNode;
  requiredRoles?: AppRole[];
}

const ProtectedRoute = ({ children, requiredRoles }: Props) => {
  const { user, roles, loading, accessError } = useAuth();
  const { pathname, search } = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    const query = new URLSearchParams(search);
    if (pathname === "/dashboard/book") query.set("continue", "booking");
    return <Navigate to={{ pathname: "/login", search: pathname === "/dashboard/book" ? query.toString() : "" }} replace />;
  }

  if (accessError) return <AccountAccessNotice />;

  if (requiredRoles && requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some((r) => roles.includes(r));
    
    if (!hasRequiredRole) {
      // Redirect customers trying to access admin to dashboard, and vice versa
      const isAdmin = roles.includes("staff") || roles.includes("super_admin");
      if (!isAdmin && !roles.includes("customer")) {
        return <AccountAccessNotice />;
      }
      return <Navigate to={isAdmin ? "/admin" : "/dashboard"} replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
