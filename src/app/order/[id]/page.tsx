import { Suspense } from "react";
import CustomerApp from "@/views/customer/CustomerApp";

async function OrderStatusContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerApp screen="status" orderId={id} />;
}

export default function OrderStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <OrderStatusContent params={params} />
    </Suspense>
  );
}
