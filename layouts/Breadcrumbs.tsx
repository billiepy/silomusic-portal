"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();
  
  if (pathname === "/" || pathname === "/login" || pathname === "/register") {
    return null;
  }

  const paths = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center space-x-1.5 text-sm text-neutral-500 dark:text-neutral-400 py-3 px-4 mb-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-sm">
      <Link
        href="/dashboard"
        className="flex items-center hover:text-neutral-950 dark:hover:text-white transition-colors"
      >
        <Home className="w-4 h-4" />
      </Link>

      {paths.map((path, index) => {
        const url = `/${paths.slice(0, index + 1).join("/")}`;
        const isLast = index === paths.length - 1;
        const name = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, " ");

        return (
          <React.Fragment key={url}>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-600" />
            {isLast ? (
              <span className="font-semibold text-neutral-900 dark:text-neutral-100 truncate max-w-[200px]">
                {name}
              </span>
            ) : (
              <Link
                href={url}
                className="hover:text-neutral-950 dark:hover:text-white transition-colors capitalize truncate max-w-[200px]"
              >
                {name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
