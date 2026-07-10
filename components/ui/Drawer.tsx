"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
  side?: "left" | "right";
}

export function Drawer({
  isOpen,
  onClose,
  title,
  children,
  className,
  side = "right",
}: DrawerProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sideClasses = {
    left: "left-0 border-r animate-in slide-in-from-left duration-200",
    right: "right-0 border-l animate-in slide-in-from-right duration-200",
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm animate-in fade-in duration-200"
      />

      {/* Drawer box */}
      <div
        className={cn(
          "fixed top-0 bottom-0 w-full max-w-md bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col z-10",
          sideClasses[side],
          className
        )}
        role="dialog"
        aria-modal="true"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-900 flex-shrink-0">
          <h4 className="text-base font-bold text-neutral-900 dark:text-white truncate">
            {title || "Options"}
          </h4>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
            aria-label="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

export default Drawer;
