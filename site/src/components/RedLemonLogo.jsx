export function RedLemonMark({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="redlemon-skin" x1="10" y1="14" x2="56" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9A5A" />
          <stop offset="0.45" stopColor="#FF5A5F" />
          <stop offset="1" stopColor="#FF2D55" />
        </linearGradient>
        <linearGradient id="redlemon-core" x1="20" y1="20" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF4DF" />
          <stop offset="1" stopColor="#FFD5AE" />
        </linearGradient>
        <linearGradient id="redlemon-leaf" x1="35" y1="6" x2="49" y2="17" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8BF2B8" />
          <stop offset="1" stopColor="#21C58B" />
        </linearGradient>
      </defs>

      <path
        d="M33.35 8.75c11.9 0 22.2 9.28 22.2 21.64 0 14.68-12.22 24.86-23.55 24.86-11.2 0-23.55-10-23.55-24.86 0-12.36 10.3-21.64 22.2-21.64h2.7Z"
        fill="url(#redlemon-skin)"
      />
      <path
        d="M32 15.25c8.57 0 16.1 6.85 16.1 15.5 0 10.21-8.55 17.95-16.1 17.95-7.54 0-16.1-7.58-16.1-17.95 0-8.65 7.53-15.5 16.1-15.5Z"
        fill="#190C12"
        fillOpacity="0.75"
      />
      <path
        d="M32 18.15c7.11 0 13.2 5.52 13.2 12.75 0 8.6-7.02 14.9-13.2 14.9-6.19 0-13.2-6.3-13.2-14.9 0-7.23 6.09-12.75 13.2-12.75Z"
        fill="url(#redlemon-core)"
      />

      <path d="M32 18.15v27.65" stroke="#FF8A65" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M24.2 22.15 32 31.55l-7.1 11.85" stroke="#FF8A65" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M39.8 22.15 32 31.55l7.1 11.85" stroke="#FF8A65" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="31.55" r="3.4" fill="#FF5A5F" />

      <path
        d="M36.6 11.8c3.44-4.73 8.92-6.07 14.2-3.49-1.17 5.75-5.9 9.18-12.08 8.76l-2.12-5.27Z"
        fill="url(#redlemon-leaf)"
      />
      <path d="M33.75 16.4c3.2-3.94 6.85-7.09 10.95-9.45" stroke="#B6FFD5" strokeWidth="2" strokeLinecap="round" />
      <circle cx="46.6" cy="9.8" r="1.8" fill="#DFFFF0" />
    </svg>
  );
}

export function RedLemonWordmark({ subtitle }) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-3">
        <RedLemonMark className="h-8 w-8 shrink-0" />
        <div className="min-w-0">
          <div className="truncate text-lg font-semibold tracking-tight text-white">Red Lemon Engineering</div>
          {subtitle ? <div className="truncate text-xs text-slate-500">{subtitle}</div> : null}
        </div>
      </div>
    </div>
  );
}
