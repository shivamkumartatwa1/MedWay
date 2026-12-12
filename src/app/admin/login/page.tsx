import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { getAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-md px-5 py-14 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
          Restricted area
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-navy">
          Administrator sign in
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          Access is limited to authenticated users with an approved admin role
          and email address.
        </p>
        <AdminLoginForm />
      </div>
    </main>
  );
}
