import { useEffect } from 'react';
import { CONSENT_EVENT, hasFunctionalityConsent } from './CookieBanner.jsx';

const CHATWOOT_BASE_URL = 'https://app.chatwoot.com';
const CHATWOOT_WEBSITE_TOKEN = 'cZHimZCpBXk1VAF53k3uiuzt';
const SCRIPT_SRC = `${CHATWOOT_BASE_URL}/packs/js/sdk.js`;

let chatwootLoaded = false;

function loadChatwoot() {
  if (chatwootLoaded) return;

  if (window.chatwootSDK) {
    window.chatwootSDK.run({
      websiteToken: CHATWOOT_WEBSITE_TOKEN,
      baseUrl: CHATWOOT_BASE_URL,
    });
    chatwootLoaded = true;
    return;
  }

  const existing = document.querySelector('script[data-chatwoot-script]');
  if (existing) return;

  const script = document.createElement('script');
  script.src = SCRIPT_SRC;
  script.async = true;
  script.dataset.chatwootScript = 'true';
  script.addEventListener('load', () => {
    if (!window.chatwootSDK || chatwootLoaded) return;
    window.chatwootSDK.run({
      websiteToken: CHATWOOT_WEBSITE_TOKEN,
      baseUrl: CHATWOOT_BASE_URL,
    });
    chatwootLoaded = true;
  });
  document.body.appendChild(script);
}

function hideChatwoot() {
  window.$chatwoot?.toggle?.('closed');
  window.$chatwoot?.toggleBubbleVisibility?.('hide');
}

function showChatwoot() {
  window.$chatwoot?.toggleBubbleVisibility?.('show');
}

export default function ChatwootWidget() {
  useEffect(() => {
    window.chatwootSettings = {
      position: 'right',
      type: 'standard',
      launcherTitle: '',
    };

    const sync = () => {
      if (hasFunctionalityConsent()) {
        loadChatwoot();
        showChatwoot();
      } else {
        hideChatwoot();
      }
    };

    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CONSENT_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return null;
}
