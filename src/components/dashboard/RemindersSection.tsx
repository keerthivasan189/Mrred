import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Calendar, CheckCircle2, Clock, CalendarPlus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface ReminderRow {
  id: string;
  vehicle_id: string;
  reminder_type: string;
  reminder_date: string;
  is_sent: boolean;
  created_at: string;
  vehicles: {
    brand: string;
    model: string;
    vehicle_number: string;
  };
}

const RemindersSection = () => {
  const { user } = useAuth();
  const [reminders, setReminders] = useState<ReminderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !supabase) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("service_reminders")
        .select(
          "id, vehicle_id, reminder_type, reminder_date, is_sent, created_at, vehicles!inner(user_id, brand, model, vehicle_number)"
        )
        .eq("vehicles.user_id", user.id)
        .order("reminder_date", { ascending: true });

      if (!cancelled) {
        setReminders((data as unknown as ReminderRow[]) || []);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <div key={i} className="glass-card rounded-xl p-5 animate-pulse h-24" />
        ))}
      </div>
    );
  }

  if (reminders.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center space-y-3">
        <Bell className="w-10 h-10 text-muted-foreground mx-auto opacity-60" />
        <div>
          <p className="text-foreground font-medium">No scheduled service reminders yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            Upcoming maintenance and periodic service due dates for your vehicles appear here.
          </p>
        </div>
        <Link
          to="/dashboard/book"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
        >
          <CalendarPlus className="w-4 h-4" />
          Book a Service
        </Link>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-3">
      {reminders.map((rem) => {
        const isPast = rem.reminder_date < today;
        return (
          <div
            key={rem.id}
            className="glass-card rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display font-semibold text-sm text-foreground">
                    {rem.reminder_type}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      rem.is_sent
                        ? "bg-green-500/15 text-green-400"
                        : isPast
                        ? "bg-destructive/15 text-destructive"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {rem.is_sent ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Notified
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3" /> {isPast ? "Due" : "Upcoming"}
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 truncate">
                  {rem.vehicles.brand} {rem.vehicles.model} • {rem.vehicles.vehicle_number}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3 h-3 shrink-0" />
                  Due:{" "}
                  {new Date(rem.reminder_date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <Link
              to="/dashboard/book"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors shrink-0"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              Book Service
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default RemindersSection;
