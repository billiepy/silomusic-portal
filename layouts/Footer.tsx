"use client";

import React from "react";
import Link from "next/link";
import { Music } from "lucide-react";

export function Footer() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";
  const supportUrl = process.env.NEXT_PUBLIC_SUPPORT_URL || "#";

  return (
    <footer className="w-full bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          <Link
            href="/docs"
            className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            API Docs
          </Link>
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            Support
          </a>
          <a
            href="https://status.silomusic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            Status
          </a>
          <a
            href="/terms"
            className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            Terms of Use
          </a>
        </div>
        <div className="mt-8 md:mt-0 md:order-1 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3">
          <div className="flex items-center text-neutral-900 dark:text-white font-bold">
            <Music className="w-5 h-5 mr-2 text-indigo-500" />
            <span>{portalName} Developer Portal</span>
          </div>
          <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">|</span>
          <p className="text-center text-xs text-neutral-400 dark:text-neutral-600">
            &copy; {new Date().getFullYear()} SiloMusic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
