"use client";

import React, { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "@/lib/queryClient";
import { ThemeProvider } from "@/layouts/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { useEffect } from "react";
import monitoring from "@/lib/monitoring";

export function Providers({ children }: { children: React.ReactNode }) {
  // Ensure queryClient is stable across renders in Next.js CSR
  const [client] = useState(() => queryClient);

  useEffect(() => {
    monitoring.init();
  }, []);

  return (
    <QueryClientProvider client={client}>
      <ThemeProvider>
        <ToastProvider>{children}</ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default Providers;
