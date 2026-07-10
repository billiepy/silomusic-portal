"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ShieldCheck, Mail, ShieldAlert, Calendar, Trash2, KeyRound, User as UserIcon } from "lucide-react";

import DashboardLayout from "@/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Alert from "@/components/ui/Alert";
import userService from "@/services/user";
import profileService from "@/services/profile";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  website: z.string().url("Invalid URL format").or(z.literal("")).optional(),
});

const passwordSchema = z
  .object({
    oldPassword: z.string().min(6, "Current password must be at least 6 characters"),
    newPassword: z.string().min(6, "New password must be at least 6 characters"),
    confirmNewPassword: z.string().min(6, "Confirm password must be at least 6 characters"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New passwords do not match",
    path: ["confirmNewPassword"],
  });

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function ProfilePage() {
  const queryClient = useQueryClient();
  const { user, logout } = useAuth();
  const { success, error: toastError, info } = useToast();
  
  // Modals state
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);

  // Fetch profile details
  const { data: profileResponse, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: () => userService.getProfile(),
    enabled: !!user,
  });

  const profileData = profileResponse?.data;

  // Profile Form
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfile,
    formState: { errors: profileErrors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      website: "",
    },
  });

  // Password Form
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
    formState: { errors: passwordErrors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  // Reset profile form when data loads
  useEffect(() => {
    if (profileData) {
      resetProfile({
        name: profileData.name || "",
        email: profileData.email || "",
        company: profileData.company || "",
        website: profileData.website || "",
      });
    } else if (user) {
      resetProfile({
        name: user.name || "",
        email: user.email || "",
        company: "",
        website: "",
      });
    }
  }, [profileData, user, resetProfile]);

  // Update Profile Mutation
  const updateProfileMutation = useMutation({
    mutationFn: (data: ProfileFormValues) => userService.updateProfile(data),
    onSuccess: (response) => {
      if (response.success && response.data) {
        queryClient.setQueryData(["profile"], response);
        // Sync local storage user
        const localUser = localStorage.getItem("silomusic_user");
        if (localUser) {
          const parsed = JSON.parse(localUser);
          parsed.name = response.data.name;
          localStorage.setItem("silomusic_user", JSON.stringify(parsed));
        }
        success("Profile updated successfully!");
      }
    },
    onError: (err) => {
      toastError(err.message || "Failed to update profile");
    },
  });

  // Change Password Mutation
  const changePasswordMutation = useMutation({
    mutationFn: (data: PasswordFormValues) => profileService.changePassword(data),
    onSuccess: () => {
      success("Password changed successfully.");
      resetPassword();
    },
    onError: (err) => {
      toastError(err.message || "Failed to change password");
    },
  });

  // Verify Email Mutation
  const verifyEmailMutation = useMutation({
    mutationFn: () => profileService.sendVerificationEmail(),
    onSuccess: () => {
      info("Verification email sent! Please check your inbox.");
    },
    onError: (err) => {
      toastError(err.message || "Failed to request verification email");
    },
  });

  // Delete Account Mutation
  const deleteAccountMutation = useMutation({
    mutationFn: () => profileService.deleteAccount(),
    onSuccess: () => {
      success("Your account has been deleted.");
      logout();
    },
    onError: (err) => {
      toastError(err.message || "Failed to delete account");
    },
  });

  const onProfileSubmit = async (data: ProfileFormValues) => {
    try {
      await updateProfileMutation.mutateAsync(data);
    } catch {}
  };

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    try {
      await changePasswordMutation.mutateAsync(data);
    } catch {}
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Profile Settings
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Manage your developer identification, verification states and security settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main profile forms */}
          <div className="lg:col-span-2 space-y-6 animate-in fade-in duration-200">
            {/* General Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Personal Details</CardTitle>
                <CardDescription>Update your developer identity details.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      id="name"
                      label="Full Name"
                      error={profileErrors.name?.message}
                      {...registerProfile("name")}
                    />
                    <Input
                      id="email"
                      label="Email Address"
                      type="email"
                      disabled
                      error={profileErrors.email?.message}
                      {...registerProfile("email")}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      id="company"
                      label="Company / Project"
                      placeholder="e.g. Acme Corp"
                      error={profileErrors.company?.message}
                      {...registerProfile("company")}
                    />
                    <Input
                      id="website"
                      label="Website URL"
                      placeholder="https://acme.org"
                      error={profileErrors.website?.message}
                      {...registerProfile("website")}
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button type="submit" isLoading={updateProfileMutation.isPending}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Change Password Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Security Credentials</CardTitle>
                <CardDescription>Update your account access password.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Input
                      id="oldPassword"
                      label="Current Password"
                      type="password"
                      placeholder="••••••••"
                      error={passwordErrors.oldPassword?.message}
                      {...registerPassword("oldPassword")}
                    />
                    <Input
                      id="newPassword"
                      label="New Password"
                      type="password"
                      placeholder="••••••••"
                      error={passwordErrors.newPassword?.message}
                      {...registerPassword("newPassword")}
                    />
                    <Input
                      id="confirmNewPassword"
                      label="Confirm Password"
                      type="password"
                      placeholder="••••••••"
                      error={passwordErrors.confirmNewPassword?.message}
                      {...registerPassword("confirmNewPassword")}
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button type="submit" isLoading={changePasswordMutation.isPending} className="gap-1.5">
                      <KeyRound className="w-4 h-4" />
                      Update Password
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Account Meta & Verification Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-6">
                {/* Profile Avatar Card */}
                <div className="flex flex-col items-center justify-center text-center pb-4 border-b border-neutral-100 dark:border-neutral-900">
                  <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-3xl mb-3 shadow-inner">
                    {user?.name ? user.name.charAt(0).toUpperCase() : <UserIcon className="w-10 h-10" />}
                  </div>
                  <h4 className="text-lg font-bold text-neutral-900 dark:text-white truncate max-w-full">
                    {user?.name}
                  </h4>
                  <p className="text-xs text-neutral-400 truncate max-w-full">{user?.email}</p>
                </div>

                {/* Email Verification Banner */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <span>Email Verification</span>
                    <span>Status</span>
                  </div>
                  
                  {user?.isVerified ? (
                    <div className="flex items-center gap-2 text-sm text-emerald-500 font-semibold bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
                      <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                      <span>Verified Developer</span>
                    </div>
                  ) : (
                    <div className="space-y-3 p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                      <div className="flex items-center gap-2 text-sm text-amber-500 font-semibold">
                        <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                        <span>Unverified Email</span>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        Verify your address to protect your API keys and configuration settings.
                      </p>
                      <Button
                        onClick={() => verifyEmailMutation.mutate()}
                        size="sm"
                        variant="outline"
                        className="w-full text-xs font-bold"
                        isLoading={verifyEmailMutation.isPending}
                      >
                        Request Verification Link
                      </Button>
                    </div>
                  )}
                </div>

                {/* Account details */}
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <span>Joined Date</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    <span>
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }) : "July 10, 2026"}
                    </span>
                  </div>
                </div>

                {/* Danger zone delete */}
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-900">
                  <Button
                    onClick={() => setIsDeleteAccountOpen(true)}
                    variant="danger"
                    size="sm"
                    className="w-full gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Delete Account confirmation dialog */}
      <ConfirmDialog
        isOpen={isDeleteAccountOpen}
        onClose={() => setIsDeleteAccountOpen(false)}
        onConfirm={() => deleteAccountMutation.mutate()}
        isConfirmLoading={deleteAccountMutation.isPending}
        title="Delete Developer Account?"
        description="Are you absolutely sure you want to delete your developer account? This action is permanent, and will delete all API Keys, Webhook endpoints, and metric histories immediately. Access cannot be recovered."
        confirmText="Yes, delete permanently"
        variant="danger"
      />
    </DashboardLayout>
  );
}
