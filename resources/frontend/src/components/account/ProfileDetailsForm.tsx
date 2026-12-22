'use client';

import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { COLOMBO_1_TO_15_ZONES } from '@/utils/shipping';
import Spinner from '@/components/common/Spinner';
import type { CustomerAuthUser } from '@/types';

const inputClass =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-hidden focus:border-[#36135d] focus:ring-2 focus:ring-[#36135d]/10 bg-white';
const labelClass = 'block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1';

/**
 * Name, mobile number and delivery address for the signed-in customer.
 * Used on the account page and in the dialog shown after a Google sign-in.
 */
export default function ProfileDetailsForm({
  user,
  submitLabel = 'Save details',
  onSaved,
  secondaryAction,
}: {
  user: CustomerAuthUser;
  submitLabel?: string;
  onSaved?: (message: string) => void;
  /** Extra button shown beside the save button, e.g. "Remind me later" or "Cancel". */
  secondaryAction?: React.ReactNode;
}) {
  const { updateProfile } = useAuth();
  const [name, setName] = useState(user.name ?? '');
  const [phone, setPhone] = useState(user.phone ?? '');
  const [address, setAddress] = useState(user.address ?? '');
  const [city, setCity] = useState(user.city ?? '');
  const [postalCode, setPostalCode] = useState(user.postal_code ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const changeCity = (value: string) => {
    setCity(value);
    const zone = COLOMBO_1_TO_15_ZONES.find((z) => z.city.toLowerCase() === value.trim().toLowerCase());
    if (zone) {
      setPostalCode(zone.postalCode);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const message = await updateProfile({
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postal_code: postalCode.trim() || null,
      });
      onSaved?.(message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your details. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      {error && (
        <div className="p-3 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-px" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="profile-name" className={labelClass}>Full name</label>
          <input id="profile-name" required maxLength={255} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="profile-phone" className={labelClass}>Mobile number</label>
          <input
            id="profile-phone"
            type="tel"
            required
            maxLength={20}
            autoComplete="tel"
            placeholder="07X XXX XXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="profile-email" className={labelClass}>Email</label>
        <input id="profile-email" value={user.email} disabled className={`${inputClass} bg-gray-50 text-gray-500 cursor-not-allowed`} />
        <p className="text-[10px] text-gray-400 mt-1">Your email is how you sign in, so it can&apos;t be changed here.</p>
      </div>

      <div>
        <label htmlFor="profile-address" className={labelClass}>Delivery address</label>
        <textarea
          id="profile-address"
          required
          rows={2}
          maxLength={500}
          autoComplete="street-address"
          placeholder="House number, street and area"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="profile-city" className={labelClass}>City</label>
          <input
            id="profile-city"
            required
            maxLength={120}
            list="profile-city-options"
            autoComplete="address-level2"
            placeholder="e.g. Colombo 05 or Kandy"
            value={city}
            onChange={(e) => changeCity(e.target.value)}
            className={inputClass}
          />
          <datalist id="profile-city-options">
            {COLOMBO_1_TO_15_ZONES.map((zone) => (
              <option key={zone.city} value={zone.city}>{zone.area}</option>
            ))}
          </datalist>
        </div>
        <div>
          <label htmlFor="profile-postal" className={labelClass}>
            Postal code <span className="font-semibold normal-case text-gray-400">(optional)</span>
          </label>
          <input
            id="profile-postal"
            maxLength={20}
            autoComplete="postal-code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
        {secondaryAction}
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-[#36135d] hover:bg-[#2a0f49] text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
        >
          {saving && <Spinner className="w-3.5 h-3.5" />}
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
