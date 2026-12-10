'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';
import GoogleContinueButton from '@/components/auth/GoogleContinueButton';
import PasswordInput from '@/components/common/PasswordInput';
import Spinner from '@/components/common/Spinner';
import BrandLoader from '@/components/common/BrandLoader';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/account';

  const { register, isAuthenticated } = useAuth();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (isAuthenticated) {
      router.push(redirectUrl);
    }
  }, [isAuthenticated, redirectUrl, router]);

  const hasMinLength = password.length >= 8;
  const passwordsMatch =
    passwordConfirmation.length > 0 && password === passwordConfirmation;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim()) {
      setError('Please provide your first name.');
      return;
    }
    if (!lastName.trim()) {
      setError('Please provide your last name.');
      return;
    }
    if (!email.trim()) {
      setError('Please provide a valid email address.');
      return;
    }
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone) {
      setError('Please provide your mobile number.');
      return;
    }
    if (phoneDigits.length < 9 || phoneDigits.length > 15 || !/^[0-9+\-\s()]+$/.test(trimmedPhone)) {
      setError('Please enter a valid mobile number (e.g. 077 123 4567).');
      return;
    }
    if (!hasMinLength) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== passwordConfirmation) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }
    if (!agreeTerms) {
      setError('You must agree to the Terms & Conditions and Privacy Policy.');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const cleanFirst = firstName.trim();
      const cleanLast = lastName.trim();
      const res = await register({
        first_name: cleanFirst,
        last_name: cleanLast,
        name: `${cleanFirst} ${cleanLast}`,
        email: email.trim(),
        phone: trimmedPhone,
        password,
        password_confirmation: passwordConfirmation,
      });

      if (res.success) {
        router.push(redirectUrl);
      } else {
        setError(res.message || 'Could not complete registration.');
      }
    } catch {
      setError('An unexpected error occurred during registration. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      mode="register"
      redirectUrl={redirectUrl}
      headline="Join Thyaga Mall today"
      subtext="Create your customer account to enjoy faster checkout, order history, wishlists, and instant Thyāga voucher savings."
    >
      <div className="mb-5">
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight font-poppins">
          Create your account
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          It takes less than a minute to get started
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-xs flex items-start gap-2.5 animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
          <div className="flex-1 font-medium">{error}</div>
        </div>
      )}

      <GoogleContinueButton
        redirectTo={redirectUrl}
        disabled={isLoading}
        onError={(message) => setError(message || null)}
      />

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="register-first-name"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              First name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-4 h-4" />
              </div>
              <input
                id="register-first-name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Kasun"
                autoComplete="given-name"
                required
                className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-last-name"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Last name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-4 h-4" />
              </div>
              <input
                id="register-last-name"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Perera"
                autoComplete="family-name"
                required
                className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>
        </div>

        {/* Email & Mandatory Mobile Number */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="register-email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Email address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="register-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                required
                className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-phone"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Mobile number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                id="register-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="077 123 4567"
                autoComplete="tel"
                required
                className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>
        </div>

        {/* Password + Confirm Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="register-password"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 z-10">
                <Lock className="w-4 h-4" />
              </div>
              <PasswordInput
                id="register-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                required
                minLength={8}
                className="w-full pl-10 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-password-confirm"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Confirm password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 z-10">
                <Lock className="w-4 h-4" />
              </div>
              <PasswordInput
                id="register-password-confirm"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                placeholder="Repeat password"
                autoComplete="new-password"
                required
                minLength={8}
                className="w-full pl-10 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/15 transition"
              />
            </div>
          </div>
        </div>

        {/* Live password status hints */}
        {(password.length > 0 || passwordConfirmation.length > 0) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] pt-0.5">
            <span
              className={`inline-flex items-center gap-1 font-medium ${
                hasMinLength ? 'text-emerald-600' : 'text-gray-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>At least 8 characters</span>
            </span>
            {passwordConfirmation.length > 0 && (
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  passwordsMatch ? 'text-emerald-600' : 'text-rose-500'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{passwordsMatch ? 'Passwords match' : 'Passwords do not match'}</span>
              </span>
            )}
          </div>
        )}

        {/* Terms Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 text-xs text-gray-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              required
              className="mt-0.5 rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] w-4 h-4 cursor-pointer"
            />
            <span className="leading-relaxed">
              I agree to Thyaga Mall&apos;s{' '}
              <Link href="/terms" className="text-[#36135d] underline underline-offset-2 font-semibold hover:text-[#a7144c]">
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-[#36135d] underline underline-offset-2 font-semibold hover:text-[#a7144c]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 bg-linear-to-r from-[#36135d] to-[#5b21b6] hover:from-[#4c1d95] hover:to-[#a7144c] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Spinner className="w-4 h-4" />
              <span>Creating Account...</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 text-center text-xs text-gray-500">
        Already have an account?{' '}
        <Link
          href={redirectUrl !== '/account' ? `/login?redirect=${encodeURIComponent(redirectUrl)}` : '/login'}
          className="font-bold text-[#36135d] hover:text-[#a7144c] underline underline-offset-2 transition"
        >
          Sign in
        </Link>
      </div>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <BrandLoader />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
