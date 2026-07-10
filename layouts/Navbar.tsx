"use client";

import React from "react";
import Link from "next/link";
import { Menu, Sun, Moon, LogOut, User as UserIcon, Music } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/hooks/useAuth";

interface NavbarProps {
  onToggleSidebar?: () => void;
  showMenuButton?: boolean;
}

export function Navbar({ onToggleSidebar, showMenuButton = false }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showMenuButton && onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="p-2 -ml-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white lg:hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Toggle Sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>
          )}

          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-indigo-600 dark:bg-indigo-500 p-1.5 rounded-lg text-white">
              <Music className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-neutral-900 dark:text-white">
              {portalName}
            </span>
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all duration-200"
            aria-label="Toggle Dark Mode"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-amber-500" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600" />
            )}
          </button>

          {user ? (
            <div className="flex items-center space-x-3 border-l border-neutral-200 dark:border-neutral-800 pl-4">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {user.name}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono capitalize">
                  {user.role}
                </span>
              </div>
              
              <Link 
                href="/profile" 
                className="w-9 h-9 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center hover:ring-2 hover:ring-indigo-500 transition-all text-neutral-600 dark:text-neutral-300"
              >
                <UserIcon className="w-5 h-5" />
              </Link>

              <button
                onClick={() => logout()}
                className="p-2 text-neutral-400 hover:text-red-500 dark:text-neutral-500 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 rounded-lg shadow transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
