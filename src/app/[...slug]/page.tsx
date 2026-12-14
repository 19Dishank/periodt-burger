import { Suspense } from "react";
import AppShell from "@/components/AppShell";

export default function CatchAllPage() {
  return (
    <Suspense fallback={null}>
      <AppShell />
    </Suspense>
  );
}
