function Logo({ size = 36, withWordmark = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="riq-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="20" fill="url(#riq-gradient)" />
        <path
          d="M12 12.5C12 11.6716 12.6716 11 13.5 11H21L26 16V27.5C26 28.3284 25.3284 29 24.5 29H13.5C12.6716 29 12 28.3284 12 27.5V12.5Z"
          fill="white"
          fillOpacity="0.9"
        />
        <path d="M21 11L26 16H22C21.4477 16 21 15.5523 21 15V11Z" fill="white" fillOpacity="0.6" />
        <path
          d="M15.5 24.5L18 27L24 20"
          stroke="#06B6D4"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {withWordmark && <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>ResumeIQ AI</span>}
    </span>
  );
}

export default Logo;
