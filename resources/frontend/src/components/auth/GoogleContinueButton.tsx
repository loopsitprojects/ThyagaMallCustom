'use client';

import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { api } from '@/services/api';

interface GoogleContinueButtonProps {
  redirectTo?: string;
  disabled?: boolean;
  onError: (message: string) => void;
}

export default function GoogleContinueButton({
  redirectTo = '/account',
  disabled = false,
  onError,
}: GoogleContinueButtonProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleContinueWithGoogle = async () => {
    if (disabled || isRedirecting) {
      return;
    }

    onError('');
    setIsRedirecting(true);

    try {
      const res = await api.getGoogleAuthUrl(redirectTo);
      if (res.success && res.url) {
        window.location.href = res.url;
        return;
      }

      onError(res.message || 'Unable to start Google sign-in right now.');
      setIsRedirecting(false);
    } catch (err: unknown) {
      onError(
        err instanceof Error
          ? err.message
          : 'Google sign-in is currently unavailable. Please try again.',
      );
      setIsRedirecting(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleContinueWithGoogle}
        disabled={disabled || isRedirecting}
        className="w-full flex items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-800 shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-all hover:bg-gray-50/90 hover:border-gray-300 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isRedirecting ? (
          <>
            <Loader2 className="h-4.5 w-4.5 animate-spin text-[#441566]" />
            <span>Connecting to Google...</span>
          </>
        ) : (
          <>
            <svg
              className="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </>
        )}
      </button>

      <div className="relative my-5">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-gray-200/90" />
        </div>
        <div className="relative flex justify-center text-[11px] font-semibold uppercase tracking-[0.12em]">
          <span className="bg-white px-3 text-gray-400">or</span>
        </div>
      </div>
    </div>
  );
}
