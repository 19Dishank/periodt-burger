"use client";

import AdminLayout from "@/layouts/AdminLayout";
import TablesPage from "@/views/admin/TablesPage";

export default function AdminTablesRoute() {
  return (
    <AdminLayout>
      <TablesPage />
    </AdminLayout>
  );
}
