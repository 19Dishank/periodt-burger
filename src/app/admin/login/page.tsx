"use client";

import { useRouter } from "next/navigation";
import LoginPage from "@/views/admin/LoginPage";

export default function AdminLoginRoute() {
  const router = useRouter();
  return (
    <LoginPage
      onLogin={() => router.push("/admin")}
      onBack={() => router.push("/t/table-5")}
    />
  );
}
