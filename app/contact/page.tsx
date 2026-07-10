"use client";

import React, { useState } from "react";
import PublicLayout from "@/layouts/PublicLayout";
import { Mail, MessageSquare, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function ContactPage() {
  const { success } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    setTimeout(() => {
      success("Message sent successfully! Our team will reach out soon.");
      setName("");
      setEmail("");
      setMessage("");
      setIsPending(false);
    }, 1000);
  };

  return (
    <PublicLayout>
      <div className="max-w-xl mx-auto space-y-8 py-8 animate-in fade-in duration-200">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Contact Sales & Partners
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            For custom bandwidth queries, SLA limits, and partnership setups.
          </p>
        </div>

        <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="contact-name"
              label="Your Name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              id="contact-email"
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-msg" className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Message Detail
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                placeholder="Describe your streaming volume expectations here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-lg outline-none focus:border-indigo-500"
                required
              />
            </div>
            <Button type="submit" className="w-full gap-1.5" isLoading={isPending}>
              <Send className="w-4 h-4" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </PublicLayout>
  );
}
