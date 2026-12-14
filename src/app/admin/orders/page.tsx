"use client";

import AdminLayout from "@/layouts/AdminLayout";
import LiveOrdersPage from "@/views/admin/LiveOrdersPage";
import { useAdmin } from "@/context/AdminContext";

export default function AdminLiveOrdersRoute() {
  const { orders, setSelected, advance } = useAdmin();
  return (
    <AdminLayout>
      <LiveOrdersPage orders={orders} onOpen={setSelected} onAdvance={advance} />
    </AdminLayout>
  );
}
