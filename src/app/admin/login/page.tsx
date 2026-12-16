import type { Metadata } from "next";
import { adminEnabled } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin login", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  return (
    <div className="container-x py-20 max-w-sm">
      <h1 className="font-display text-3xl font-semibold">Admin</h1>
      {!adminEnabled() ? (
        <p className="mt-4 text-sm text-red-800">Admin is disabled. Set ADMIN_PASSWORD and SESSION_SECRET in .env.local.</p>
      ) : (
        <form method="post" action="/api/admin/login" className="card mt-6 p-6 grid gap-4">
          <div><label className="label" htmlFor="pw">Password</label><input id="pw" name="password" type="password" className="field" autoComplete="current-password" required /></div>
          {sp.error && <p className="text-sm text-red-700" role="alert">Incorrect password.</p>}
          <button className="btn btn-dark">Sign in</button>
        </form>
      )}
    </div>
  );
}
