import type { Session, User } from "@supabase/supabase-js";
import type { Database } from "./types";

type AppRole = Database["public"]["Enums"]["app_role"];
type Row = Record<string, any>;

interface LocalUserRecord {
  id: string;
  email: string;
  password: string;
  role: AppRole;
}

interface LocalDb {
  users: LocalUserRecord[];
  profiles: Row[];
  user_roles: Row[];
  vehicles: Row[];
  bookings: Row[];
  services: Row[];
  parts: Row[];
  service_records: Row[];
  loyalty_points: Row[];
  invoices: Row[];
  service_reminders: Row[];
  site_settings: Row[];
}

const DB_KEY = "mrx-local-demo-db-v1";
const SESSION_KEY = "mrx-local-demo-session-v1";

function nowIso() {
  return new Date().toISOString();
}

function futureDate(daysAhead: number) {
  const d = new Date(Date.now() + daysAhead * 86_400_000);
  return d.toISOString().split("T")[0];
}

function createInitialDb(): LocalDb {
  const customerId = "11111111-1111-4111-8111-111111111111";
  const adminId = "22222222-2222-4222-8222-222222222222";
  const vehicleId = "33333333-3333-4333-8333-333333333333";
  const serviceRecordId = "44444444-4444-4444-8444-444444444444";
  const ts = nowIso();

  return {
    users: [
      { id: customerId, email: "customer@mrred.local", password: "password123", role: "customer" },
      { id: adminId, email: "admin@mrred.local", password: "password123", role: "super_admin" },
    ],
    profiles: [
      {
        id: "p-" + customerId,
        user_id: customerId,
        name: "Demo Rider",
        email: "customer@mrred.local",
        mobile_number: "9876543210",
        address: "HSR Layout Sector 2, Bangalore",
        profile_photo: null,
        created_at: ts,
        updated_at: ts,
      },
      {
        id: "p-" + adminId,
        user_id: adminId,
        name: "Mr Red Admin",
        email: "admin@mrred.local",
        mobile_number: "9886919869",
        address: "HSR Layout, Bangalore",
        profile_photo: null,
        created_at: ts,
        updated_at: ts,
      },
    ],
    user_roles: [
      { id: "r-" + customerId, user_id: customerId, role: "customer" },
      { id: "r-" + adminId, user_id: adminId, role: "super_admin" },
    ],
    vehicles: [
      {
        id: vehicleId,
        user_id: customerId,
        vehicle_type: "Bike",
        vehicle_number: "KA01MR1234",
        brand: "Royal Enfield",
        model: "Classic 350",
        fuel_type: "Petrol",
        manufacturing_year: 2023,
        vehicle_photo: null,
        created_at: ts,
        updated_at: ts,
      },
    ],
    bookings: [
      {
        id: "b-1",
        user_id: customerId,
        vehicle_id: vehicleId,
        service_type: "General Service",
        vehicle_type: "Bike",
        booking_date: futureDate(2),
        booking_time: "10:30",
        pickup_location: "HSR Layout Sector 2, Bangalore",
        estimated_price: 900,
        status: "pending",
        assigned_agent: null,
        notes: null,
        rating: null,
        review: null,
        created_at: ts,
        updated_at: ts,
      },
    ],
    services: [
      { id: "s-1", name: "General Service", category: "Both", price_car: 1500, price_bike: 900, description: "Complete multi-point checkup", is_active: true, sort_order: 1, created_at: ts, updated_at: ts },
      { id: "s-2", name: "Oil Change", category: "Both", price_car: 800, price_bike: 500, description: "Engine oil & filter replacement", is_active: true, sort_order: 2, created_at: ts, updated_at: ts },
      { id: "s-3", name: "Full Service", category: "Both", price_car: 3500, price_bike: 2100, description: "Comprehensive doorstep overhaul", is_active: true, sort_order: 3, created_at: ts, updated_at: ts },
      { id: "s-4", name: "Wash & Detailing", category: "Both", price_car: 500, price_bike: 300, description: "Foam wash and polish", is_active: true, sort_order: 4, created_at: ts, updated_at: ts },
      { id: "s-5", name: "Brake Service", category: "Both", price_car: 2000, price_bike: 1200, description: "Brake pads & fluid check", is_active: true, sort_order: 5, created_at: ts, updated_at: ts },
      { id: "s-6", name: "Engine Repair", category: "Both", price_car: 5000, price_bike: 3000, description: "Diagnostics & engine tuning", is_active: true, sort_order: 6, created_at: ts, updated_at: ts },
      { id: "s-7", name: "Tyre Replacement", category: "Both", price_car: 3000, price_bike: 1800, description: "On-spot tyre swap & puncture", is_active: true, sort_order: 7, created_at: ts, updated_at: ts },
      { id: "s-8", name: "AC Service", category: "Car", price_car: 1800, price_bike: 0, description: "AC gas refill & cooling check", is_active: true, sort_order: 8, created_at: ts, updated_at: ts },
    ],
    parts: [
      { id: "pt-1", name: "Synthetic Engine Oil 1L", price: 650, is_active: true, created_at: ts, updated_at: ts },
      { id: "pt-2", name: "Brake Pad Set", price: 850, is_active: true, created_at: ts, updated_at: ts },
    ],
    service_records: [
      {
        id: serviceRecordId,
        vehicle_id: vehicleId,
        service_date: futureDate(-30),
        service_type: "General Service",
        description: "Periodic doorstep checkup completed",
        parts_replaced: "Engine oil, Air filter",
        service_cost: 900,
        technician_name: "Ramesh K",
        before_image: null,
        after_image: null,
        invoice_file: null,
        created_at: ts,
        updated_at: ts,
      },
    ],
    loyalty_points: [
      {
        id: "lp-1",
        vehicle_id: vehicleId,
        service_dots: 2,
        wash_dots: 1,
        last_reset_date: ts,
        created_at: ts,
        updated_at: ts,
      },
    ],
    invoices: [
      {
        id: "inv-1",
        service_id: serviceRecordId,
        invoice_number: "INV-DEMO-001",
        invoice_pdf: null,
        created_at: ts,
      },
    ],
    service_reminders: [
      {
        id: "rem-1",
        vehicle_id: vehicleId,
        reminder_type: "Periodic Service Due",
        reminder_date: futureDate(30),
        is_sent: false,
        created_at: ts,
      },
    ],
    site_settings: [
      { id: "ss-1", setting_key: "shop_name", setting_value: "Mr Red OSB Service", setting_label: "Shop Name", setting_group: "general", created_at: ts, updated_at: ts },
      { id: "ss-2", setting_key: "shop_phone", setting_value: "+919886919869", setting_label: "Phone Number", setting_group: "general", created_at: ts, updated_at: ts },
      { id: "ss-3", setting_key: "shop_email", setting_value: "mrredosbservice@gmail.com", setting_label: "Email", setting_group: "general", created_at: ts, updated_at: ts },
      { id: "ss-4", setting_key: "shop_whatsapp", setting_value: "919886919869", setting_label: "WhatsApp Number", setting_group: "general", created_at: ts, updated_at: ts },
      { id: "ss-5", setting_key: "shop_address", setting_value: "Bangalore, India", setting_label: "Address", setting_group: "general", created_at: ts, updated_at: ts },
    ],
  };
}

function loadDb(): LocalDb {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw) as LocalDb;
  } catch {
    // Ignore corrupted storage and reset below
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db: LocalDb) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors
  }
}

function buildSession(record: LocalUserRecord): Session {
  const user: User = {
    id: record.id,
    aud: "authenticated",
    role: "authenticated",
    email: record.email,
    email_confirmed_at: nowIso(),
    phone: "",
    confirmed_at: nowIso(),
    last_sign_in_at: nowIso(),
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: { email: record.email },
    identities: [],
    created_at: nowIso(),
    updated_at: nowIso(),
  };
  return {
    access_token: "local-demo-token",
    refresh_token: "local-demo-refresh",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    token_type: "bearer",
    user,
  };
}

function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function saveSession(session: Session | null) {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

function ensureUserRecord(db: LocalDb, email: string, password: string): LocalUserRecord {
  const normalized = email.trim().toLowerCase();
  const existing = db.users.find((u) => u.email.toLowerCase() === normalized);
  if (existing) return existing;

  const id = crypto.randomUUID();
  const role: AppRole = normalized.startsWith("admin@") ? "super_admin" : "customer";
  const ts = nowIso();
  const created: LocalUserRecord = { id, email: normalized, password, role };
  db.users.push(created);
  db.profiles.push({
    id: "p-" + id,
    user_id: id,
    name: normalized.split("@")[0] || "Local User",
    email: normalized,
    mobile_number: "",
    address: "",
    profile_photo: null,
    created_at: ts,
    updated_at: ts,
  });
  db.user_roles.push({ id: "r-" + id, user_id: id, role });
  saveDb(db);
  return created;
}

function enrichRow(db: LocalDb, table: string, row: Row): Row {
  if (table === "service_records" || table === "loyalty_points" || table === "service_reminders") {
    const vehicle = db.vehicles.find((v) => v.id === row.vehicle_id) || null;
    return { ...row, vehicles: vehicle };
  }
  if (table === "invoices") {
    const svc = db.service_records.find((s) => s.id === row.service_id) || null;
    const vehicle = svc ? db.vehicles.find((v) => v.id === svc.vehicle_id) || null : null;
    return { ...row, service_records: svc ? { ...svc, vehicles: vehicle } : null };
  }
  return { ...row };
}

function getFieldByPath(row: Row, path: string): unknown {
  return path.split(".").reduce<any>((acc, key) => (acc == null ? undefined : acc[key]), row);
}

type Filter =
  | { kind: "eq"; col: string; val: unknown }
  | { kind: "in"; col: string; vals: unknown[] };

class LocalQueryBuilder {
  private op: "select" | "insert" | "update" | "delete" = "select";
  private payload: any = null;
  private filters: Filter[] = [];
  private orderBy: { col: string; ascending: boolean } | null = null;
  private maxRows: number | null = null;
  private selectAfterWrite = false;
  private returnMode: "many" | "single" | "maybeSingle" = "many";
  private headOnly = false;

  constructor(private table: keyof LocalDb) {}

  select(_columns = "*", options?: { count?: string; head?: boolean }) {
    if (this.op !== "select") this.selectAfterWrite = true;
    if (options?.head) this.headOnly = true;
    return this;
  }

  insert(values: Row | Row[]) {
    this.op = "insert";
    this.payload = Array.isArray(values) ? values : [values];
    return this;
  }

  update(patch: Row) {
    this.op = "update";
    this.payload = patch;
    return this;
  }

  delete() {
    this.op = "delete";
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push({ kind: "eq", col, val });
    return this;
  }

  in(col: string, vals: unknown[]) {
    this.filters.push({ kind: "in", col, vals });
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    this.orderBy = { col, ascending: opts?.ascending !== false };
    return this;
  }

  limit(n: number) {
    this.maxRows = n;
    return this;
  }

  single() {
    this.returnMode = "single";
    return this;
  }

  maybeSingle() {
    this.returnMode = "maybeSingle";
    return this;
  }

  private matches(enriched: Row) {
    return this.filters.every((f) => {
      const value = getFieldByPath(enriched, f.col);
      return f.kind === "eq" ? value === f.val : f.vals.includes(value);
    });
  }

  private execute() {
    const db = loadDb();
    const list = (db[this.table] as Row[]) || [];
    const ts = nowIso();

    if (this.op === "insert") {
      const inserted = (this.payload as Row[]).map((item) => ({
        id: item.id || crypto.randomUUID(),
        created_at: item.created_at || ts,
        updated_at: item.updated_at || ts,
        ...item,
      }));
      db[this.table] = [...list, ...inserted] as any;
      saveDb(db);
      return this.formatResult(this.selectAfterWrite ? inserted : inserted);
    }

    if (this.op === "update") {
      const updatedRows: Row[] = [];
      db[this.table] = list.map((row) => {
        if (!this.matches(enrichRow(db, this.table, row))) return row;
        const next = { ...row, ...this.payload, updated_at: ts };
        updatedRows.push(next);
        return next;
      }) as any;
      saveDb(db);
      return this.formatResult(this.selectAfterWrite ? updatedRows : updatedRows);
    }

    if (this.op === "delete") {
      const remaining: Row[] = [];
      const deleted: Row[] = [];
      for (const row of list) {
        if (this.matches(enrichRow(db, this.table, row))) deleted.push(row);
        else remaining.push(row);
      }
      db[this.table] = remaining as any;
      saveDb(db);
      return this.formatResult(deleted);
    }

    let rows = list
      .map((row) => enrichRow(db, this.table, row))
      .filter((row) => this.matches(row));

    if (this.orderBy) {
      const { col, ascending } = this.orderBy;
      rows = [...rows].sort((a, b) => {
        const av = a[col] ?? "";
        const bv = b[col] ?? "";
        if (av < bv) return ascending ? -1 : 1;
        if (av > bv) return ascending ? 1 : -1;
        return 0;
      });
    }

    if (this.maxRows !== null) rows = rows.slice(0, this.maxRows);

    if (this.headOnly) {
      return { data: null, count: rows.length, error: null };
    }
    return this.formatResult(rows, rows.length);
  }

  private formatResult(rows: Row[], count?: number) {
    if (this.returnMode === "single") {
      if (!rows.length) {
        return { data: null, error: { message: "Row not found", code: "PGRST116" } };
      }
      return { data: rows[0], error: null };
    }
    if (this.returnMode === "maybeSingle") {
      return { data: rows[0] ?? null, error: null };
    }
    return { data: rows, count: count ?? rows.length, error: null };
  }

  then<TResult1 = any, TResult2 = never>(
    onfulfilled?: ((value: any) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }
}

export function createLocalMockClient() {
  const listeners = new Set<(event: string, session: Session | null) => void>();

  const emit = (event: string, session: Session | null) => {
    saveSession(session);
    listeners.forEach((cb) => cb(event, session));
  };

  return {
    auth: {
      onAuthStateChange(cb: (event: string, session: Session | null) => void) {
        listeners.add(cb);
        const current = loadSession();
        queueMicrotask(() => cb("INITIAL_SESSION", current));
        return {
          data: {
            subscription: {
              unsubscribe: () => listeners.delete(cb),
            },
          },
        };
      },
      async signUp({ email, password }: { email: string; password: string }) {
        const db = loadDb();
        const normalized = email.trim().toLowerCase();
        if (db.users.some((u) => u.email.toLowerCase() === normalized)) {
          return { data: { user: null, session: null }, error: new Error("User already registered locally.") };
        }
        const record = ensureUserRecord(db, normalized, password);
        const session = buildSession(record);
        emit("SIGNED_IN", session);
        return { data: { user: session.user, session }, error: null };
      },
      async signInWithPassword({ email, password }: { email: string; password: string }) {
        const db = loadDb();
        const normalized = email.trim().toLowerCase();
        if (!normalized || !password) {
          return { data: { user: null, session: null }, error: new Error("Enter email and password.") };
        }
        const existing = db.users.find((u) => u.email.toLowerCase() === normalized);
        if (existing && existing.password !== password && normalized !== "customer@mrred.local" && normalized !== "admin@mrred.local") {
          return { data: { user: null, session: null }, error: new Error("Invalid login credentials.") };
        }
        const record = existing ?? ensureUserRecord(db, normalized, password);
        const session = buildSession(record);
        emit("SIGNED_IN", session);
        return { data: { user: session.user, session }, error: null };
      },
      async signInWithOAuth({ provider }: { provider: string }) {
        const db = loadDb();
        const record = ensureUserRecord(db, `${provider}.rider@mrred.local`, "oauth-local");
        const session = buildSession(record);
        emit("SIGNED_IN", session);
        return { data: { provider, url: "" }, error: null };
      },
      async resetPasswordForEmail(_email: string) {
        return { data: {}, error: null };
      },
      async updateUser({ password }: { password?: string }) {
        const session = loadSession();
        if (!session?.user) {
          return { data: { user: null }, error: new Error("No active local session.") };
        }
        if (password) {
          const db = loadDb();
          const target = db.users.find((u) => u.id === session.user.id);
          if (target) {
            target.password = password;
            saveDb(db);
          }
        }
        return { data: { user: session.user }, error: null };
      },
      async signOut() {
        emit("SIGNED_OUT", null);
        return { error: null };
      },
    },
    from(table: keyof LocalDb) {
      return new LocalQueryBuilder(table);
    },
    storage: {
      from(_bucket: string) {
        return {
          async upload(path: string, file: File) {
            const url = URL.createObjectURL(file);
            return { data: { path: url || path }, error: null };
          },
          getPublicUrl(path: string) {
            return { data: { publicUrl: path } };
          },
        };
      },
    },
  };
}
