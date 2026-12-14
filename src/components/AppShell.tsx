"use client";

import { usePathname, useRouter } from "next/navigation";
import CustomerApp from "../views/customer/CustomerApp";
import AdminApp from "../views/admin/AdminApp";

export default function AppShell() {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const navigate = (next: string) => {
    router.push(next);
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  };

  return pathname.startsWith("/admin") ? (
    <AdminApp onCustomer={() => navigate("/")} />
  ) : (
    <CustomerApp path={pathname} navigate={navigate} />
  );
}
