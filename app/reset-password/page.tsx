"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { useAuth } from "@/hooks/useAuth";
import AuthLayout from "@/layouts/AuthLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Alert from "@/components/ui/Alert";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { resetPassword, isResetPasswordLoading, resetPasswordError, resetPasswordSuccess } = useAuth();
  const [tokenError, setTokenError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setTokenError("Invalid or missing password reset token. Please request a new link.");
    } else {
      setTokenError(null);
    }
  }, [token]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordValues) => {
    if (!token) return;
    try {
      await resetPassword({
        token,
        password: data.password,
      });
    } catch (err) {
      // Handled by state
    }
  };

  return (
    <>
      <div className="flex flex-col space-y-2 text-center mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Reset password
        </h1>
        <p className="text-sm text-neutral-400">
          Enter your new password below to update your account
        </p>
      </div>

      {tokenError ? (
        <div className="space-y-4">
          <Alert variant="error">{tokenError}</Alert>
          <Link href="/forgot-password" className="block">
            <Button className="w-full">Request new link</Button>
          </Link>
        </div>
      ) : resetPasswordSuccess ? (
        <div className="space-y-4 text-center">
          <Alert variant="success">Password updated successfully!</Alert>
          <Link href="/login">
            <Button className="w-full">Sign In</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {resetPasswordError && (
            <Alert variant="error">
              {resetPasswordError instanceof Error ? resetPasswordError.message : "Failed to reset password. The link may have expired."}
            </Alert>
          )}

          <Input
            id="password"
            label="New Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />

          <Input
            id="confirmPassword"
            label="Confirm New Password"
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <Button type="submit" className="w-full mt-2" isLoading={isResetPasswordLoading}>
            Reset Password
          </Button>
        </form>
      )}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthLayout>
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <ResetPasswordForm />
      </Suspense>
    </AuthLayout>
  );
}
