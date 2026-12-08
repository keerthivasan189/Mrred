declare global {
  interface Window {
    MRX_BACKEND_CONFIG?: { supabaseUrl?: string; supabasePublishableKey?: string };
    mrxOpenAccount?: (route: string, search?: string) => void;
    mrxOpenBooking?: (search?: string) => void;
  }
}

const DEFAULT_SUPABASE_URL = "https://henktnabwxjunrnyoawu.supabase.co";

const runtimeConfig = typeof window !== "undefined" ? window.MRX_BACKEND_CONFIG : undefined;

export const projectUrl =
  runtimeConfig?.supabaseUrl?.trim() ||
  import.meta.env.VITE_SUPABASE_URL ||
  DEFAULT_SUPABASE_URL;
export const publicKey =
  runtimeConfig?.supabasePublishableKey?.trim() ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "";
