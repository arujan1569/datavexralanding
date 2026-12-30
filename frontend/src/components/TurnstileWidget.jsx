import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise = null;

function loadTurnstileScript() {
  if (typeof window !== 'undefined' && window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-turnstile-script]');

      const handleLoad = () => {
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error('Turnstile failed to initialize.'));
      };

      if (existing) {
        existing.addEventListener('load', handleLoad, { once: true });
        existing.addEventListener('error', () => reject(new Error('Turnstile failed to load.')), {
          once: true,
        });
        return;
      }

      const script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.dataset.turnstileScript = 'true';
      script.addEventListener('load', handleLoad, { once: true });
      script.addEventListener(
        'error',
        () => {
          scriptPromise = null;
          script.remove();
          reject(new Error('Turnstile failed to load.'));
        },
        { once: true }
      );
      document.head.appendChild(script);
    });
  }

  return scriptPromise;
}

const TurnstileWidget = forwardRef(function TurnstileWidget({ siteKey, onToken, onError }, ref) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenRef = useRef(onToken);
  const onErrorRef = useRef(onError);

  onTokenRef.current = onToken;
  onErrorRef.current = onError;

  useEffect(() => {
    let cancelled = false;

    if (!siteKey) {
      console.error('[Turnstile] VITE_TURNSTILE_SITE_KEY is not set.');
      onTokenRef.current?.('');
      onErrorRef.current?.('Human verification is unavailable right now. Please email us directly.');
      return undefined;
    }

    loadTurnstileScript()
      .then((turnstile) => {
        if (cancelled || !containerRef.current || widgetIdRef.current !== null) return;

        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action: 'contact',
          theme: 'light',
          size: 'flexible',
          callback: (token) => {
            onTokenRef.current?.(token || '');
          },
          'expired-callback': () => {
            onTokenRef.current?.('');
          },
          'timeout-callback': () => {
            onTokenRef.current?.('');
          },
          'error-callback': (errorCode) => {
            console.error('[Turnstile] Challenge error:', errorCode);
            onTokenRef.current?.('');
            onErrorRef.current?.(
              'Human verification failed. Please refresh the page and try again, or email us directly.'
            );
          },
        });
      })
      .catch((error) => {
        if (cancelled) return;
        console.error('[Turnstile]', error.message);
        onTokenRef.current?.('');
        onErrorRef.current?.(
          'Human verification could not load. Please refresh the page and try again, or email us directly.'
        );
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  useImperativeHandle(
    ref,
    () => ({
      reset() {
        if (widgetIdRef.current !== null && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
        }
      },
    }),
    []
  );

  return <div ref={containerRef} className="min-h-[65px] w-full" />;
});

export default TurnstileWidget;
