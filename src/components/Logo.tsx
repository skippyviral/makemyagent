import { Link } from 'react-router-dom';
import { site } from '../data/site';

export function Spark({
  size = 20,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 1.4c.72 6.3 4.3 9.88 10.6 10.6-6.3.72-9.88 4.3-10.6 10.6C11.28 16.3 7.7 12.72 1.4 12 7.7 11.28 11.28 7.7 12 1.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Logo({
  light = false,
  onNavigate,
  className = '',
}: {
  light?: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <Link
      to="/"
      className={`logo${light ? ' logo--light' : ''}${className ? ` ${className}` : ''}`}
      aria-label="MakeMyAgent by Zenblox — home"
      onClick={onNavigate}
    >
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
          <rect width="64" height="64" rx="19" fill="#2B55FF" />
          <g stroke="#FFFDF8" strokeWidth="5.2" strokeLinecap="round">
            <path d="M32 13v38M13 32h38M18.6 18.6l26.8 26.8M45.4 18.6L18.6 45.4" />
          </g>
          <circle cx="32" cy="32" r="6.2" fill="#D9F36A" stroke="#2B55FF" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="logo__type">
        <span className="logo__name">{site.wordmark}</span>
        <span className="logo__by">by Zenblox</span>
      </span>
    </Link>
  );
}
