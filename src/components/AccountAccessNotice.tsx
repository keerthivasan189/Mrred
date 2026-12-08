import { useAuth } from "@/hooks/useAuth";

export default function AccountAccessNotice() {
  const { accessError, retryAccess, signOut } = useAuth();
  return (
    <main className="mx-auto max-w-md space-y-4 p-8">
      <h1 className="text-xl font-semibold">{accessError ? "We couldn’t check portal access" : "Portal access is unavailable"}</h1>
      <p>{accessError ? "Check your connection and try again." : "Ask Mr Red support to confirm the permissions on your account."}</p>
      <div className="flex flex-wrap gap-4">
        <button className="underline" onClick={retryAccess}>Check access again</button>
        <button className="underline" onClick={signOut}>Sign out</button>
        <a className="underline" href="/contact">Contact options</a>
      </div>
    </main>
  );
}
