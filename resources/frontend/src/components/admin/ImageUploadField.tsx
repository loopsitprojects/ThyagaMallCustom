'use client';

import React, { useState } from 'react';
import { ImageIcon, Upload, X } from 'lucide-react';
import Spinner from '@/components/common/Spinner';
import { getAssetUrl } from '@/utils/assets';

interface ImageUploadFieldProps {
  /** The saved image: a site path such as /uploads/... or an https:// address */
  value: string;
  onChange: (value: string) => void;
  /** Uploads the chosen file and resolves with the path to save */
  onUpload: (file: File) => Promise<string>;
  placeholder?: string;
  inputClassName?: string;
}

/** One image picked by uploading a JPG, PNG or WebP (or dragging it in), with a link box as a fallback. */
export default function ImageUploadField({
  value,
  onChange,
  onUpload,
  placeholder = 'Or paste a web address (https://...)',
  inputClassName = 'w-full px-3 py-2 border border-gray-300 rounded-lg',
}: ImageUploadFieldProps) {
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (file: File | undefined) => {
    if (!file || isUploading) return;
    setIsUploading(true);
    try {
      onChange(await onUpload(file));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex items-start gap-3">
      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void upload(Array.from(e.dataTransfer.files).find((file) => file.type.startsWith('image/')));
        }}
        className={`relative w-20 h-20 shrink-0 rounded-lg border-2 border-dashed overflow-hidden flex items-center justify-center cursor-pointer transition ${
          value ? 'border-gray-200 bg-gray-50' : 'border-purple-200 bg-purple-50/50 hover:bg-purple-50 hover:border-purple-300'
        } ${isUploading ? 'pointer-events-none' : ''}`}
        title="Upload a photo"
      >
        {isUploading ? (
          <Spinner className="w-5 h-5 text-[#36135d]" />
        ) : value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={getAssetUrl(value)} alt="" className="w-full h-full object-cover" />
        ) : (
          <ImageIcon className="w-6 h-6 text-purple-300" />
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            void upload(file);
          }}
        />
      </label>

      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-2">
          <label
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-purple-200 bg-purple-50 text-[#36135d] text-xs font-bold cursor-pointer hover:bg-purple-100 transition ${
              isUploading ? 'opacity-60 pointer-events-none' : ''
            }`}
          >
            {isUploading ? <Spinner className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
            {isUploading ? 'Uploading...' : value ? 'Change photo' : 'Upload photo'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                void upload(file);
              }}
            />
          </label>
          {value && !isUploading && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-bold text-gray-500 hover:text-red-600 hover:bg-red-50 transition"
            >
              <X className="w-3.5 h-3.5" />
              Remove
            </button>
          )}
        </div>
        <p className="text-[11px] text-gray-500">JPG, PNG or WebP, up to 4 MB. You can also drag a photo onto the box.</p>
        <input
          maxLength={500}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          pattern="^(/(?!/)\S*|https://\S+)$"
          title="A full https:// link or a site path starting with /"
          className={inputClassName}
        />
      </div>
    </div>
  );
}
