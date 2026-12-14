"use client";

import AdminLayout from "@/layouts/AdminLayout";
import AppearancePage from "@/views/admin/AppearancePage";

export default function AdminAppearanceRoute() {
  return (
    <AdminLayout>
      <AppearancePage />
    </AdminLayout>
  );
}
