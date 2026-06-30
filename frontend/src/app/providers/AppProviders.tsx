import type { PropsWithChildren } from "react";

import QueryProvider from "@/app/providers/QueryProvider";

export default function AppProviders({
  children,
}: PropsWithChildren) {
  return (
    <QueryProvider>
      {children}
    </QueryProvider>
  );
}