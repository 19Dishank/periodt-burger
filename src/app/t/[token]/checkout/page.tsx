import { Suspense } from "react";
import CustomerApp from "@/views/customer/CustomerApp";

async function TableCheckoutContent({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <CustomerApp screen="details" token={token} />;
}

export default function TableCheckoutPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <TableCheckoutContent params={params} />
    </Suspense>
  );
}
