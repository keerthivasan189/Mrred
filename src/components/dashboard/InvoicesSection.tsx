import { useEffect, useState } from "react";
import { FileText, ExternalLink, Calendar, IndianRupee } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface CustomerInvoiceRow {
  id: string;
  invoice_number: string;
  invoice_pdf: string | null;
  created_at: string;
  service_records: {
    id: string;
    service_date: string;
    service_type: string;
    service_cost: number | null;
    description: string | null;
    vehicles: {
      brand: string;
      model: string;
      vehicle_number: string;
    };
  };
}

const InvoicesSection = () => {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState<CustomerInvoiceRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !supabase) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("invoices")
        .select(
          "id, invoice_number, invoice_pdf, created_at, service_records!inner(id, service_date, service_type, service_cost, description, vehicles!inner(user_id, brand, model, vehicle_number))"
        )
        .eq("service_records.vehicles.user_id", user.id)
        .order("created_at", { ascending: false });

      if (!cancelled) {
        setInvoices((data as unknown as CustomerInvoiceRow[]) || []);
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

  if (invoices.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-60" />
        <p className="text-foreground font-medium">No invoices available yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Invoices issued after completed doorstep services appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {invoices.map((inv) => {
        const svc = inv.service_records;
        const veh = svc?.vehicles;
        return (
          <div
            key={inv.id}
            className="glass-card rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display font-semibold text-sm text-foreground">
                    #{inv.invoice_number}
                  </p>
                  {svc?.service_type && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {svc.service_type}
                    </span>
                  )}
                </div>
                {veh && (
                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    {veh.brand} {veh.model} • {veh.vehicle_number}
                  </p>
                )}
                {svc?.service_date && (
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                    <Calendar className="w-3 h-3 shrink-0" />
                    {new Date(svc.service_date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {svc?.service_cost != null && (
                <div className="text-right">
                  <p className="font-display font-bold text-base text-foreground flex items-center">
                    <IndianRupee className="w-3.5 h-3.5" />
                    {Number(svc.service_cost).toLocaleString("en-IN")}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Billed</p>
                </div>
              )}
              {inv.invoice_pdf && (
                <a
                  href={inv.invoice_pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                >
                  <span>View PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default InvoicesSection;
