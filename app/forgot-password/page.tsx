"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { useAuth } from "@/hooks/useAuth";
import AuthLayout from "@/layouts/AuthLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Alert from "@/components/ui/Alert";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const { forgotPassword, isForgotPasswordLoading, forgotPasswordError, forgotPasswordSuccess } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    try {
      await forgotPassword(data.email);
    } catch (err) {
      // Handled by state
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col space-y-2 text-center mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Forgot password?
        </h1>
        <p className="text-sm text-neutral-400">
          Enter your email address and we&apos;ll send you a link to reset your password
        </p>
      </div>

      {forgotPasswordSuccess ? (
        <div className="space-y-4 text-center">
          <Alert variant="success">
            If an account exists for that email, we have sent password reset instructions.
          </Alert>
          <div className="pt-2">
            <Link href="/login">
              <Button variant="outline" className="w-full">
                Back to Sign In
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {forgotPasswordError && (
            <Alert variant="error">
              {forgotPasswordError instanceof Error ? forgotPasswordError.message : "Something went wrong. Please try again."}
            </Alert>
          )}

          <Input
            id="email"
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <Button type="submit" className="w-full mt-2" isLoading={isForgotPasswordLoading}>
            Send Reset Link
          </Button>
        </form>
      )}

      {!forgotPasswordSuccess && (
        <div className="mt-6 text-center text-sm text-neutral-400 border-t border-neutral-800 pt-6">
          Back to{" "}
          <Link
            href="/login"
            className="text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Sign in
          </Link>
        </div>
      )}
    </AuthLayout>
  );
}
