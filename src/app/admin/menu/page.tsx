"use client";

import AdminLayout from "@/layouts/AdminLayout";
import MenuManagementPage from "@/views/admin/MenuManagementPage";

export default function AdminMenuRoute() {
  return (
    <AdminLayout>
      <MenuManagementPage />
    </AdminLayout>
  );
}
