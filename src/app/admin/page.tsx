"use client";

import AdminLayout from "@/layouts/AdminLayout";
import DashboardPage from "@/views/admin/DashboardPage";
import { useAdmin } from "@/context/AdminContext";

export default function AdminDashboardRoute() {
  const { setSelected } = useAdmin();
  return (
    <AdminLayout>
      <DashboardPage onOrder={setSelected} />
    </AdminLayout>
  );
}
