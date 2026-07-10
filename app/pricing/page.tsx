"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Check, Info } from "lucide-react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";

export default function PricingPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  const tiers = [
    {
      name: "Free Sandbox",
      price: "$0",
      period: "forever",
      desc: "Perfect for testing, prototyping and hackathons.",
      features: [
        "60 requests per hour",
        "Sandbox API Keys (1 limit)",
        "320kbps MP3 audio encoding",
        "Community forum support",
        "Access to Standard Webhooks (1 URL)",
      ],
      cta: "Get Sandbox Key",
      href: "/register",
      popular: false,
    },
    {
      name: "Developer Tier",
      price: "$49",
      period: "per month",
      desc: "Ideal for production apps and growing music platforms.",
      features: [
        "10,000 requests per hour",
        "Production API Keys (up to 5)",
        "High-fidelity FLAC streaming support",
        "Email support (under 24h SLA)",
        "Advanced Webhooks (3 endpoints)",
        "Granular key permissions",
      ],
      cta: "Subscribe Now",
      href: "/register",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "per year",
      desc: "Custom high-bandwidth streaming requirements.",
      features: [
        "Unlimited requests / Custom SLA",
        "Dedicated edge caches",
        "Lossless master codec stream endpoints",
        "24/7/365 dedicated engineer support",
        "Custom gateway configuration",
      ],
      cta: "Contact Sales",
      href: "/contact",
      popular: false,
    },
  ];

  const featuresComparison = [
    { name: "Monthly requests limit", free: "5,000", developer: "1,500,000", enterprise: "Unlimited" },
    { name: "Rate limit thresholds", free: "60 req/hr", developer: "10,000 req/hr", enterprise: "Custom" },
    { name: "Streaming format codec", free: "MP3 (320kbps)", developer: "MP3 + FLAC", enterprise: "MP3 + FLAC + Lossless" },
    { name: "API Key limit", free: "1 Key", developer: "5 Keys", enterprise: "Unlimited" },
    { name: "Webhook endpoints", free: "1 URL", developer: "3 URLs", enterprise: "Unlimited" },
    { name: "Uptime SLA guard", free: "Best effort", developer: "99.9% Uptime", enterprise: "99.99% Uptime" },
  ];

  return (
    <PublicLayout>
      <div className="max-w-6xl mx-auto space-y-16 py-8">
        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
            Choose the tier suited for your application volumes. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between p-8 bg-white dark:bg-neutral-950 border rounded-2xl shadow-sm transition-all duration-300 ${
                tier.popular
                  ? "border-indigo-600 ring-2 ring-indigo-600/10 dark:ring-indigo-500/10 scale-105"
                  : "border-neutral-200 dark:border-neutral-800"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white bg-indigo-600">
                  Most Popular
                </span>
              )}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{tier.name}</h3>
                  <p className="text-xs text-neutral-400 mt-1">{tier.desc}</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-neutral-900 dark:text-white">{tier.price}</span>
                  <span className="text-xs text-neutral-400">/{tier.period}</span>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-neutral-100 dark:border-neutral-900">
                  {tier.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-start gap-2.5 text-xs text-neutral-500 dark:text-neutral-400 leading-none">
                      <Check className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-8">
                <Link href={tier.href}>
                  <Button
                    variant={tier.popular ? "primary" : "outline"}
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Feature comparison table */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Quota & Limit Comparison</h2>
            <p className="text-xs text-neutral-400 mt-1">Detailed feature breakdown across subscriptions.</p>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Features & Quotas</TableHead>
                <TableHead>Sandbox</TableHead>
                <TableHead>Developer</TableHead>
                <TableHead>Enterprise</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {featuresComparison.map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-semibold text-neutral-900 dark:text-white">{row.name}</TableCell>
                  <TableCell className="font-mono text-xs">{row.free}</TableCell>
                  <TableCell className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{row.developer}</TableCell>
                  <TableCell className="font-mono text-xs">{row.enterprise}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </PublicLayout>
  );
}
