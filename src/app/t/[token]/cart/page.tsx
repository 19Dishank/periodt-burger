import { Suspense } from "react";
import CustomerApp from "@/views/customer/CustomerApp";

async function TableCartContent({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <CustomerApp screen="cart" token={token} />;
}

export default function TableCartPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <TableCartContent params={params} />
    </Suspense>
  );
}
