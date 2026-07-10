"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Music,
  Code2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Activity,
  Cpu,
  Layers,
  CheckCircle,
  HelpCircle,
  Play,
  Share2,
  Terminal,
} from "lucide-react";
import PublicLayout from "@/layouts/PublicLayout";
import Button from "@/components/ui/Button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100 },
  },
};

export default function HomePage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How do I authenticate my client requests?",
      a: "SiloMusic uses Bearer Tokens passed inside the Authorization header. You can generate and revoke tokens directly inside the developer dashboard.",
    },
    {
      q: "What is the request rate limit on the Free Sandbox tier?",
      a: "The Sandbox tier allows up to 60 API requests per hour. If you require higher limits, you can upgrade to the Developer tier (10k requests/hr) or Enterprise tier.",
    },
    {
      q: "Does SiloMusic support FLAC or high-fidelity output streams?",
      a: "Yes. Our audio engine encodes outputs in 320kbps MP3 by default, and high-fidelity FLAC streaming for supported premium subscriptions.",
    },
  ];

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="py-12 sm:py-24 flex flex-col items-center text-center relative overflow-hidden">
        {/* Animated background bubble */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Cpu className="w-3.5 h-3.5 animate-spin" />
          API V2.0 live on Cloudflare Edge
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white max-w-4xl leading-tight"
        >
          Stream High-Fidelity Audio with{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-300">
            {portalName} APIs
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed"
        >
          Unlock high-fidelity search metadata, CD-quality streaming codecs, and webhook listeners in under 50ms.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center z-10"
        >
          <Link href="/register">
            <Button size="lg" className="w-48 shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">
              Get API Keys
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          <Link href="/docs">
            <Button variant="outline" size="lg" className="w-48 hover:bg-neutral-100 dark:hover:bg-neutral-900">
              Read API Docs
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Core Features */}
      <section className="py-16 border-t border-neutral-200 dark:border-neutral-800">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Built for Scalable Audio Apps</h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
            A unified suite of REST endpoints delivering music catalog metadata and stream links.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <motion.div
            variants={itemVariants}
            className="group flex flex-col p-6 bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm hover:border-indigo-500/50 dark:hover:border-indigo-500/30 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">Ultra-Low Latency</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Global CDN edge routers dispatch search queries and streaming urls instantly.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="group flex flex-col p-6 bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm hover:border-indigo-500/50 dark:hover:border-indigo-500/30 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">Developer Friendly</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Clean JSON schemas, SDK documentation, and sandbox playgrounds for testing.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="group flex flex-col p-6 bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm hover:border-indigo-500/50 dark:hover:border-indigo-500/30 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">Robust Security</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Granular access scopes, rate limiting thresholds, and JWT validation.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Architecture Section */}
      <section className="py-16 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20 rounded-3xl p-8 my-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Edge-First Architecture</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
              SiloMusic is deployed on Cloudflare Pages and Edge workers, connecting to a globally distributed database cache pool. This guarantees high bandwidth for raw audio transfer and metadata lookups.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">CDN Audio Streaming</span>
                  <p className="text-xs text-neutral-500">Audio stream chunks are cached closest to your users.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">Sub-50ms Metadata API</span>
                  <p className="text-xs text-neutral-500">Redis cache layers deliver song listings instantly.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl font-mono text-xs text-neutral-300">
            <div className="flex items-center gap-2 border-b border-neutral-800 pb-3 mb-4 text-neutral-500">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>SiloMusic System Topology</span>
            </div>
            <div className="space-y-2">
              <p className="text-indigo-400 font-semibold">[User App/Browser]</p>
              <p className="pl-4 border-l-2 border-neutral-800">→ connects to [Cloudflare Edge Gateways]</p>
              <p className="pl-8 border-l-2 border-neutral-800">→ resolves via [API Edge Workers]</p>
              <p className="pl-12 border-l-2 border-neutral-800">→ queries [Global Database Mirror]</p>
              <p className="pl-12 border-l-2 border-neutral-800">→ streams from [CDN Media buckets]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why SiloMusic (Uptime & Metrics) */}
      <section className="py-16 border-t border-neutral-200 dark:border-neutral-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">99.98%</div>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">API Core Uptime</h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">Continuously monitored gateways.</p>
          </div>
          <div className="p-6">
            <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">&lt;45ms</div>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Query Latency</h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">Edge-accelerated database caches.</p>
          </div>
          <div className="p-6">
            <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">6+</div>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">SDK Languages</h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">Python, Go, Node, Java libraries.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 border-t border-neutral-200 dark:border-neutral-800 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-950"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left text-sm font-bold text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-900/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <HelpCircle className={`w-4 h-4 text-indigo-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="p-5 pt-0 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-100 dark:border-neutral-900 leading-relaxed bg-neutral-50/30 dark:bg-neutral-950">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 to-purple-900 rounded-3xl p-8 text-center text-white my-8 relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent opacity-50 pointer-events-none" />
        <h2 className="text-3xl font-bold">Ready to Stream?</h2>
        <p className="text-sm text-neutral-300 max-w-md mx-auto mt-4 leading-relaxed">
          Create an account to retrieve your development sandbox API key and begin querying our catalogue in minutes.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/register">
            <Button size="lg" className="px-8 shadow-lg active:scale-95 transition-all">
              Register Developer Account
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
