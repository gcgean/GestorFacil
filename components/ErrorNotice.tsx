'use client';
import { useEffect, useRef } from 'react';

export function ErrorNotice({ message }: { message: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (message) {
      ref.current?.focus({ preventScroll: true });
      ref.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  }, [message]);
  return message ? <p className="error" role="alert" ref={ref} tabIndex={-1}>{message}</p> : null;
}
