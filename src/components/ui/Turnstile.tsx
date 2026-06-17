/**
 * Cloudflare Turnstile widget (invisible/managed CAPTCHA).
 *
 * Renders only when VITE_TURNSTILE_SITE_KEY is configured, so the form keeps
 * working in local dev / before setup. On success it hands a token to the
 * parent, which forwards it to the submit-contact Edge Function for
 * server-side verification.
 */
import { useEffect, useRef } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    turnstile?: any;
  }
}

interface Props {
  siteKey?: string;
  onToken: (token: string) => void;
}

export function Turnstile({ siteKey, onToken }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!siteKey || !ref.current) return;
    let widgetId: string | undefined;

    const render = () => {
      if (window.turnstile && ref.current) {
        widgetId = window.turnstile.render(ref.current, {
          sitekey: siteKey,
          callback: (token: string) => onTokenRef.current(token),
          'expired-callback': () => onTokenRef.current(''),
          'error-callback': () => onTokenRef.current(''),
        });
      }
    };

    if (window.turnstile) {
      render();
    } else {
      const id = 'cf-turnstile-script';
      if (!document.getElementById(id)) {
        const script = document.createElement('script');
        script.id = id;
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.onload = render;
        document.head.appendChild(script);
      } else {
        document.getElementById(id)!.addEventListener('load', render);
      }
    }

    return () => {
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey]);

  if (!siteKey) return null;
  return <div ref={ref} className="my-2" />;
}
