"use client";

import React, { useEffect, useState, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MailCheck, ShieldAlert, Loader2 } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import AuthLayout from "@/layouts/AuthLayout";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";

function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { verifyEmail, isVerifyingEmail, verifyEmailError, verifyEmailSuccess } = useAuth();
  const [errorText, setErrorText] = useState<string | null>(null);
  const calledVerify = useRef(false);

  useEffect(() => {
    if (!token) {
      setErrorText("Missing email verification token. Please verify your link is correct.");
      return;
    }

    if (calledVerify.current) return;
    calledVerify.current = true;

    verifyEmail(token).catch((err) => {
      setErrorText(err?.message || "Verification failed. The token may be invalid or expired.");
    });
  }, [token, verifyEmail]);

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-4">
      {isVerifyingEmail ? (
        <>
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          <h1 className="text-xl font-bold text-white">Verifying email...</h1>
          <p className="text-sm text-neutral-400">
            Please wait while we confirm your email address.
          </p>
        </>
      ) : verifyEmailSuccess ? (
        <>
          <div className="bg-emerald-500/10 p-3 rounded-full text-emerald-400">
            <MailCheck className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-bold text-white">Email Verified!</h1>
          <p className="text-sm text-neutral-400">
            Your email address has been successfully verified. You can now access all portal features.
          </p>
          <div className="w-full pt-4">
            <Link href="/login">
              <Button className="w-full">Sign In to Dashboard</Button>
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="bg-red-500/10 p-3 rounded-full text-red-400">
            <ShieldAlert className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-bold text-white">Verification Failed</h1>
          <p className="text-sm text-neutral-400 leading-relaxed">
            {errorText || "We were unable to verify your email address."}
          </p>
          <div className="w-full pt-4 space-y-2">
            <Link href="/login">
              <Button variant="outline" className="w-full">
                Back to Sign In
              </Button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthLayout>
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          <h1 className="text-xl font-bold text-white mt-4">Loading...</h1>
        </div>
      }>
        <VerifyEmailForm />
      </Suspense>
    </AuthLayout>
  );
}
