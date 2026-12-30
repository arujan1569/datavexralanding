import { useEffect } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';

export default function ProductPage() {
  usePageMeta({
    title: 'Vex Rely X1 | Datavexra',
    description:
      'Discover Vex Rely X1 from Datavexra, the structured workspace for pipeline records, data quality results and incident management.',
    path: '/vex-rely-x1',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      aria-label="Vex Rely X1 product page"
      className="min-h-[70vh] bg-cloud"
    />
  );
}
