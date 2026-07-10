"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { X, CheckCircle2, AlertTriangle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/utils/cn";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  title?: string;
  message: string;
  type?: ToastType;
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, message, type = "info", duration = 4000 }: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, title, message, type, duration }]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return {
    toast: (message: string, type: ToastType = "info", title?: string) =>
      context.addToast({ message, type, title }),
    success: (message: string, title?: string) =>
      context.addToast({ message, type: "success", title }),
    error: (message: string, title?: string) =>
      context.addToast({ message, type: "error", title }),
    warning: (message: string, title?: string) =>
      context.addToast({ message, type: "warning", title }),
    info: (message: string, title?: string) =>
      context.addToast({ message, type: "info", title }),
  };
}

function ToastContainer() {
  const context = useContext(ToastContext);
  if (!context || context.toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const borders = {
    success: "border-emerald-500/30 dark:border-emerald-500/20 bg-emerald-50/95 dark:bg-emerald-950/90 text-emerald-900 dark:text-emerald-300",
    error: "border-red-500/30 dark:border-red-500/20 bg-red-50/95 dark:bg-red-950/90 text-red-900 dark:text-red-300",
    warning: "border-amber-500/30 dark:border-amber-500/20 bg-amber-50/95 dark:bg-amber-950/90 text-amber-900 dark:text-amber-300",
    info: "border-blue-500/30 dark:border-blue-500/20 bg-blue-50/95 dark:bg-blue-950/90 text-blue-900 dark:text-blue-300",
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {context.toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md animate-in slide-in-from-bottom-5 fade-in duration-300",
            borders[toast.type || "info"]
          )}
          role="alert"
        >
          <div className="flex-shrink-0 mt-0.5">{icons[toast.type || "info"]}</div>
          <div className="flex-1 min-w-0">
            {toast.title && <h5 className="font-semibold text-sm leading-tight mb-1">{toast.title}</h5>}
            <p className="text-xs font-medium leading-relaxed opacity-95">{toast.message}</p>
          </div>
          <button
            onClick={() => context.removeToast(toast.id)}
            className="flex-shrink-0 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
