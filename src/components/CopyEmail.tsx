'use client';

import { useEffect, useState } from 'react';

type Props = { email: string; className?: string };

export function CopyEmail({ email, className }: Props) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timer = window.setTimeout(() => setState('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">
        {state === 'copied' ? 'Address copied' : state === 'failed' ? 'Copy failed. Select the address above' : 'Copy address'}
      </span>
    </button>
  );
}
