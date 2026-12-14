import { Suspense } from "react";
import CustomerApp from "@/views/customer/CustomerApp";

async function TableMenuContent({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <CustomerApp screen="menu" token={token} />;
}

export default function TableMenuPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <TableMenuContent params={params} />
    </Suspense>
  );
}
