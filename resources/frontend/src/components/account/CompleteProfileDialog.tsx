'use client';

import React from 'react';
import { UserRoundPen } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import ProfileDetailsForm from '@/components/account/ProfileDetailsForm';

/**
 * Asks a customer who signed in with Google for the details Google doesn't share: a mobile number
 * and a delivery address. Shown after every Google sign-in until they are saved.
 */
export default function CompleteProfileDialog() {
  const { user, isProfilePromptOpen, closeProfilePrompt } = useAuth();
  const { showToast } = useCart();

  if (!isProfilePromptOpen || !user) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center sm:p-4 bg-black/50 backdrop-blur-[2px] print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="complete-profile-title"
    >
      <div className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-5 sm:p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 text-[#36135d] flex items-center justify-center shrink-0">
            <UserRoundPen className="w-5 h-5" />
          </div>
          <div>
            <h2 id="complete-profile-title" className="text-base sm:text-lg font-black text-gray-900">
              Welcome, {user.name?.split(' ')[0] || 'there'}! Finish setting up your account
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Add your mobile number and delivery address so we can reach you about your orders and fill in checkout for you.
            </p>
          </div>
        </div>

        <ProfileDetailsForm
          user={user}
          onSaved={(message) => showToast(message)}
          secondaryAction={
            <button
              type="button"
              onClick={closeProfilePrompt}
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-bold transition cursor-pointer"
            >
              Remind me later
            </button>
          }
        />
      </div>
    </div>
  );
}
