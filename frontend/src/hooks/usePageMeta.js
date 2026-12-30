import { useEffect } from 'react';

const SITE_URL = 'https://datavexra.com';

/**
 * Keeps the document title, meta description and canonical URL in sync with
 * the active route and restores the landing-page defaults on unmount.
 */
export default function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const descriptionTag = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousTitle = document.title;
    const previousDescription = descriptionTag?.getAttribute('content') ?? '';
    const previousCanonical = canonical?.getAttribute('href') ?? '';

    if (title) document.title = title;
    if (description && descriptionTag) descriptionTag.setAttribute('content', description);
    if (path && canonical) canonical.setAttribute('href', `${SITE_URL}${path}`);

    return () => {
      document.title = previousTitle;
      if (descriptionTag) descriptionTag.setAttribute('content', previousDescription);
      if (canonical) canonical.setAttribute('href', previousCanonical);
    };
  }, [title, description, path]);
}
