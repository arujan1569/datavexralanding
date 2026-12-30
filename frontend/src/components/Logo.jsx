import { Link } from 'react-router-dom';

const logoSources = {
  dark: '/images/logo-wordmark.webp',
  light: '/images/logo-wordmark-light.webp',
};

export default function Logo({ className = '', onDark = false }) {
  return (
    <Link
      to="/"
      aria-label="Datavexra home"
      className={`inline-flex items-center rounded-md ${className}`}
    >
      <img
        src={onDark ? logoSources.light : logoSources.dark}
        alt=""
        width="480"
        height="73"
        className="h-7 w-auto sm:h-8"
      />
    </Link>
  );
}
