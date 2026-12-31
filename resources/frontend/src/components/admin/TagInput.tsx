'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface TagInputProps {
  id?: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  /** Tags offered as one-click choices below the box. */
  suggestions?: string[];
  maxTags?: number;
  maxLength?: number;
  placeholder?: string;
}

/**
 * Free-text tag picker: type a tag and press Enter (or comma), or click a suggestion.
 * Tags are trimmed and never repeated, ignoring letter case.
 */
export default function TagInput({
  id,
  tags,
  onChange,
  suggestions = [],
  maxTags = 10,
  maxLength = 40,
  placeholder = 'Type a tag and press Enter',
}: TagInputProps) {
  const [draft, setDraft] = useState('');
  const isFull = tags.length >= maxTags;
  const hasTag = (tag: string) => tags.some((t) => t.toLowerCase() === tag.toLowerCase());

  const addTag = (raw: string) => {
    const tag = raw.replace(/\s+/g, ' ').trim().slice(0, maxLength);
    if (!tag || isFull || hasTag(tag)) return;
    onChange([...tags, tag]);
  };

  const commitDraft = () => {
    draft.split(',').forEach((part) => addTag(part));
    setDraft('');
  };

  const removeTag = (tag: string) => onChange(tags.filter((t) => t !== tag));

  const openSuggestions = suggestions.filter((s) => !hasTag(s));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5 w-full min-h-[42px] px-2 py-1.5 border border-gray-300 rounded-lg bg-white focus-within:border-[#36135d]">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-purple-50 border border-purple-200 pl-2.5 pr-1 py-0.5 text-xs font-semibold text-[#36135d]"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="rounded-full p-0.5 text-purple-400 hover:bg-purple-100 hover:text-[#36135d] cursor-pointer"
              aria-label={`Remove ${tag}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
        {!isFull && (
          <input
            id={id}
            type="text"
            value={draft}
            maxLength={maxLength * 3}
            onChange={(e) => {
              if (e.target.value.includes(',')) {
                e.target.value.split(',').slice(0, -1).forEach((part) => addTag(part));
                setDraft(e.target.value.split(',').pop() ?? '');
              } else {
                setDraft(e.target.value);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitDraft();
              } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
                removeTag(tags[tags.length - 1]);
              }
            }}
            onBlur={commitDraft}
            placeholder={tags.length === 0 ? placeholder : 'Add another...'}
            className="flex-1 min-w-[140px] px-1 py-1 text-sm outline-hidden bg-transparent"
          />
        )}
      </div>
      {isFull ? (
        <p className="mt-1 text-xs text-gray-500">Up to {maxTags} tags.</p>
      ) : (
        openSuggestions.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {openSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addTag(s)}
                className="inline-flex items-center gap-0.5 rounded-full border border-dashed border-gray-300 px-2 py-0.5 text-[11px] text-gray-600 hover:border-[#36135d] hover:text-[#36135d] cursor-pointer"
              >
                <Plus size={10} />
                {s}
              </button>
            ))}
          </div>
        )
      )}
    </div>
  );
}
