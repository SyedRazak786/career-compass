import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { toArray } from '../../utils/validation';

/**
 * Chip-style tag input. Value is an array of strings; onChange emits array.
 * Users can type a tag + Enter/comma, or paste a comma-separated list.
 */
export default function TagInput({ id, value = [], onChange, placeholder = 'Type and press Enter…', error, suggestions = [] }) {
  const tags = Array.isArray(value) ? value : toArray(value);
  const [draft, setDraft] = useState('');

  function addTag(raw) {
    const parts = toArray(raw);
    if (!parts.length) return;
    const merged = [...tags];
    for (const p of parts) {
      if (!merged.some((t) => t.toLowerCase() === p.toLowerCase())) merged.push(p);
    }
    onChange(merged);
    setDraft('');
  }

  function removeTag(tag) {
    onChange(tags.filter((t) => t !== tag));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === 'Backspace' && draft === '' && tags.length) {
      removeTag(tags[tags.length - 1]);
    }
  }

  const availableSuggestions = suggestions.filter((s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase()));

  return (
    <div>
      <div
        className={`input flex min-h-[46px] flex-wrap items-center gap-1.5 !p-2 ${error ? 'input-error' : ''}`}
        onClick={() => document.getElementById(id)?.focus()}
      >
        {tags.map((tag) => (
          <span key={tag} className="chip !border-brand-200 !bg-brand-50 !text-brand-700 dark:!border-brand-900 dark:!bg-brand-950/60 dark:!text-brand-300">
            {tag}
            <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`} className="rounded-full p-0.5 hover:bg-brand-200/60 dark:hover:bg-brand-900">
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          id={id}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => addTag(draft)}
          placeholder={tags.length ? '' : placeholder}
          className="min-w-[120px] flex-1 bg-transparent px-1.5 py-1 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {draft.trim() && (
          <button type="button" onClick={() => addTag(draft)} aria-label="Add tag" className="rounded-lg p-1 text-brand-600 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-slate-800">
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>
      {availableSuggestions.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {availableSuggestions.slice(0, 10).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addTag(s)}
              className="rounded-full border border-dashed border-slate-300 px-2.5 py-0.5 text-xs text-slate-500 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-brand-500 dark:hover:text-brand-300"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
