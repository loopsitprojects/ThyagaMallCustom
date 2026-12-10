'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';
import GoogleContinueButton from '@/components/auth/GoogleContinueButton';
import PasswordInput from '@/components/common/PasswordInput';
import Spinner from '@/components/common/Spinner';
import BrandLoader from '@/components/common/BrandLoader';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/account';
  const googleCode = searchParams.get('google_code');
  const googleError = searchParams.get('google_error');

  const { login, loginWithGoogleCode, isAuthenticated } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handledGoogleCodeRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (isAuthenticated && !googleCode) {
      router.push(redirectUrl);
    }
  }, [isAuthenticated, googleCode, redirectUrl, router]);

  React.useEffect(() => {
    if (googleError) {
      setError(googleError);
    }
  }, [googleError]);

  React.useEffect(() => {
    if (!googleCode || handledGoogleCodeRef.current === googleCode) {
      return;
    }

    handledGoogleCodeRef.current = googleCode;
    let active = true;

    const completeGoogleSignIn = async () => {
      setError(null);
      setIsGoogleLoading(true);

      const res = await loginWithGoogleCode(googleCode);
      if (!active) {
        return;
      }

      if (res.success) {
        router.replace(res.redirect || redirectUrl);
      } else {
        setError(res.message || 'Could not complete Google sign-in. Please try again.');
        setIsGoogleLoading(false);
      }
    };

    completeGoogleSignIn();

    return () => {
      active = false;
    };
  }, [googleCode, loginWithGoogleCode, redirectUrl, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please provide both your email address and password.');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const res = await login(email.trim(), password);
      if (res.success) {
        router.push(redirectUrl);
      } else {
        setError(res.message || 'Invalid email or password.');
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      mode="login"
      redirectUrl={redirectUrl}
      headline="Welcome back to Thyaga Mall"
      subtext="Sign in to track your islandwide deliveries, view order receipts, and shop faster with saved preferences."
    >
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight font-poppins">
          Login with Thyaga
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Enter your email and password to continue shopping
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-xs flex items-start gap-2.5 animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
          <div className="flex-1 font-medium">{error}</div>
        </div>
      )}

      <GoogleContinueButton
        redirectTo={redirectUrl}
        disabled={isLoading || isGoogleLoading}
        onError={(message) => setError(message || null)}
      />

      {isGoogleLoading && (
        <div className="mb-4 flex items-center justify-center gap-2 rounded-xl bg-purple-50 px-3.5 py-2.5 text-xs font-semibold text-[#441566]">
          <Spinner className="h-4 w-4" />
          <span>Signing you in with Google...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Address */}
        <div>
          <label
            htmlFor="login-email"
            className="block text-xs font-semibold text-gray-700 mb-1.5"
          >
            Email address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              id="login-email"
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

        {/* Password + Forgot Password link */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-gray-700"
            >
              Password
            </label>
            <Link
              href={email.trim() ? `/forgot-password?email=${encodeURIComponent(email.trim())}` : '/forgot-password'}
              className="text-xs font-bold text-[#6d28d9] hover:text-[#a7144c] transition"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 z-10">
              <Lock className="w-4 h-4" />
            </div>
            <PasswordInput
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full pl-10 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
            />
          </div>
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] w-4 h-4 cursor-pointer"
            />
            <span className="text-gray-600 font-medium">Keep me signed in</span>
          </label>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 bg-linear-to-r from-[#36135d] to-[#5b21b6] hover:from-[#4c1d95] hover:to-[#a7144c] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Spinner className="w-4 h-4" />
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 text-center text-xs text-gray-500">
        New to Thyaga Mall?{' '}
        <Link
          href={redirectUrl !== '/account' ? `/register?redirect=${encodeURIComponent(redirectUrl)}` : '/register'}
          className="font-bold text-[#36135d] hover:text-[#a7144c] underline underline-offset-2 transition"
        >
          Create an account
        </Link>
      </div>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <BrandLoader />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
