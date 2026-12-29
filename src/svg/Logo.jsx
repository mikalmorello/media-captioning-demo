export default function Logo() {
  return (
    <svg className="logo" role="img" aria-label="Accessible Media Analytics" width="202" height="56" viewBox="0 0 202 56">
      <rect x="1" y="6" width="44" height="32" rx="6" fill="#188290" />
      <path d="M12 38v10l11-10z" fill="#188290" />
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
        <path d="M9 18h16M31 18h6M9 27h8M23 27h14" />
      </g>
      <g fill="#000" fontFamily="Montserrat, sans-serif" fontWeight="600">
        <text x="56" y="25" fontSize="21" letterSpacing="1">ACCESSIBLE</text>
        <text x="56" y="44" fontSize="15.5" letterSpacing="-0.25">MEDIA ANALYTICS</text>
      </g>
    </svg>
  )
}
