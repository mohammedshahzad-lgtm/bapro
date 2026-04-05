interface ServiceIconProps {
  name: string;
  className?: string;
}

export default function ServiceIcon({ name, className = "w-12 h-12" }: ServiceIconProps) {
  const icons: Record<string, React.ReactNode> = {
    "clipboard-check": (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="6" width="28" height="36" rx="3" />
        <path d="M18 6V4a4 4 0 118 0v2" />
        <path d="M17 24l4 4 10-10" />
      </svg>
    ),
    "arrows-spin": (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 12A16 16 0 0112 12" />
        <path d="M12 36a16 16 0 0024 0" />
        <polyline points="36 6 36 12 30 12" />
        <polyline points="12 42 12 36 18 36" />
      </svg>
    ),
    users: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="16" r="6" />
        <path d="M6 38c0-6.627 5.373-12 12-12s12 5.373 12 12" />
        <circle cx="34" cy="16" r="5" />
        <path d="M42 38c0-5.523-3.582-10-8-10" />
      </svg>
    ),
    rocket: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4c0 0-16 8-16 28l16-8 16 8c0-20-16-28-16-28z" />
        <circle cx="24" cy="22" r="3" />
        <path d="M14 36l-4 8" />
        <path d="M34 36l4 8" />
      </svg>
    ),
    building: (
      <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="20" height="34" rx="2" />
        <rect x="28" y="18" width="12" height="24" rx="2" />
        <line x1="14" y1="14" x2="22" y2="14" />
        <line x1="14" y1="20" x2="22" y2="20" />
        <line x1="14" y1="26" x2="22" y2="26" />
        <line x1="14" y1="32" x2="22" y2="32" />
        <line x1="33" y1="24" x2="35" y2="24" />
        <line x1="33" y1="30" x2="35" y2="30" />
        <rect x="16" y="36" width="6" height="6" />
      </svg>
    ),
  };

  return (
    <span aria-hidden="true" className="text-[var(--color-accent)]">
      {icons[name] || icons["clipboard-check"]}
    </span>
  );
}
