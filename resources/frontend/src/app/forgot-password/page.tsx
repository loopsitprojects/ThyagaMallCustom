'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Mail,
  Lock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import { api } from '@/services/api';
import AuthShell from '@/components/auth/AuthShell';
import PasswordInput from '@/components/common/PasswordInput';
import Spinner from '@/components/common/Spinner';
import BrandLoader from '@/components/common/BrandLoader';

function ForgotPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const initialEmail = searchParams.get('email') || '';

  const isResetMode = Boolean(token);

  // Request reset link state
  const [email, setEmail] = useState(initialEmail);
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);

  // Reset password state (when coming from email link ?token=...&email=...)
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState<string | null>(null);
  const [resetError, setResetError] = useState<string | null>(null);

  const handleRequestLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setRequestError('Please enter your email address.');
      return;
    }

    setRequestError(null);
    setRequestLoading(true);
    try {
      const res = await api.customerForgotPassword(email.trim());
      setRequestSuccess(res.message);
    } catch (err: unknown) {
      setRequestError(err instanceof Error ? err.message : 'Unable to process request. Please try again.');
    } finally {
      setRequestLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setResetError('Please enter your email address.');
      return;
    }
    if (password.length < 8) {
      setResetError('New password must be at least 8 characters long.');
      return;
    }
    if (password !== passwordConfirmation) {
      setResetError('Passwords do not match. Please re-enter.');
      return;
    }

    setResetError(null);
    setResetLoading(true);
    try {
      const res = await api.customerResetPassword({
        email: email.trim(),
        token,
        password,
        password_confirmation: passwordConfirmation,
      });
      setResetSuccess(res.message);
    } catch (err: unknown) {
      setResetError(
        err instanceof Error ? err.message : 'This reset link is invalid or has expired.'
      );
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <AuthShell
      mode="forgot"
      headline="Recover access to your account"
      subtext="Resetting your password is quick and secure. Follow the link sent to your inbox to set a fresh password."
    >
      <div className="mb-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 text-[#36135d] flex items-center justify-center shrink-0">
            <KeyRound className="w-4 h-4" />
          </div>
          <h1 className="text-lg sm:text-2xl font-black text-gray-900 tracking-tight font-poppins leading-tight">
            {isResetMode ? 'Set a new password' : 'Forgot your password?'}
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          {isResetMode
            ? 'Choose a strong password of at least 8 characters for your account.'
            : 'Enter the email address registered with your account and we will send you a password reset link.'}
        </p>
      </div>

      {isResetMode ? (
        resetSuccess ? (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-4 rounded-2xl text-xs flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold text-sm text-emerald-900">Password Updated!</div>
                <p className="leading-relaxed">{resetSuccess}</p>
              </div>
            </div>

            <Link
              href="/login"
              className="w-full bg-linear-to-r from-[#36135d] to-[#5b21b6] hover:from-[#4c1d95] hover:to-[#a7144c] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md"
            >
              <span>Sign In Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            {resetError && (
              <div
                role="alert"
                className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-xs flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                <div className="flex-1 font-medium">{resetError}</div>
              </div>
            )}

            <div>
              <label
                htmlFor="reset-email"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reset-password"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                New password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 z-10">
                  <Lock className="w-4 h-4" />
                </div>
                <PasswordInput
                  id="reset-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="w-full pl-10 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reset-password-confirm"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Confirm new password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 z-10">
                  <Lock className="w-4 h-4" />
                </div>
                <PasswordInput
                  id="reset-password-confirm"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  placeholder="Repeat your new password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="w-full pl-10 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={resetLoading}
              className="w-full bg-linear-to-r from-[#36135d] to-[#5b21b6] hover:from-[#4c1d95] hover:to-[#a7144c] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-70"
            >
              {resetLoading ? (
                <>
                  <Spinner className="w-4 h-4" />
                  <span>Resetting Password...</span>
                </>
              ) : (
                <>
                  <span>Reset Password</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="pt-1 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6d28d9] hover:text-[#36135d] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          </form>
        )
      ) : requestSuccess ? (
        <div className="space-y-4">
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-4 rounded-2xl text-xs flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-sm text-emerald-900">Check your inbox</div>
              <p className="leading-relaxed">{requestSuccess}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setRequestSuccess(null);
                setRequestError(null);
              }}
              className="flex-1 py-3 px-4 rounded-xl border border-gray-200 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] font-bold text-xs transition cursor-pointer"
            >
              Try another email
            </button>
            <Link
              href="/login"
              className="flex-1 bg-[#36135d] hover:bg-[#a7144c] text-white font-bold py-3 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
            >
              <span>Return to Sign In</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleRequestLink} className="space-y-4">
          {requestError && (
            <div
              role="alert"
              className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              <div className="flex-1 font-medium">{requestError}</div>
            </div>
          )}

          <div>
            <label
              htmlFor="forgot-email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Email address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                required
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={requestLoading}
            className="w-full bg-linear-to-r from-[#36135d] to-[#5b21b6] hover:from-[#4c1d95] hover:to-[#a7144c] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-70"
          >
            {requestLoading ? (
              <>
                <Spinner className="w-4 h-4" />
                <span>Sending Reset Link...</span>
              </>
            ) : (
              <>
                <span>Send Reset Link</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="pt-1 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6d28d9] hover:text-[#36135d] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </form>
      )}
    </AuthShell>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <BrandLoader />
        </div>
      }
    >
      <ForgotPasswordContent />
    </Suspense>
  );
}
