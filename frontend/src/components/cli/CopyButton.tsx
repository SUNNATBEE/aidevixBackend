'use client';

import { useState } from 'react';

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('ok');
    } catch {
      setState('fail');
    }
    setTimeout(() => setState('idle'), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Nusxalash: ${label}`}
      className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#c9d1d9] transition-colors hover:border-white/40 hover:text-[#f0f6fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
    >
      <span aria-live="polite">{state === 'ok' ? 'Nusxalandi' : state === 'fail' ? "Nusxalab bo'lmadi" : 'Nusxalash'}</span>
    </button>
  );
}
