// The original app's logo: the university shield beside the product name.
export default function Logo() {
  return (
    <svg className="logo" role="img" aria-label="Accessible Media Analytics" width="202" height="48" viewBox="0 0 202 48">
      <g fill="none">
        <g transform="translate(-182 -36)"><g transform="translate(-430)"><g transform="translate(608 25)">
          <image width="48" height="69" x="0" y="0" href={`${import.meta.env.BASE_URL}shield.png`} />
          <g fill="#000" fontFamily="Montserrat, sans-serif" fontWeight="600" fontSize="22" letterSpacing="1" transform="translate(56 9)">
            <text>
              <tspan x="0" y="21">ACCESSIBLE</tspan>
              <tspan x="0" y="48" fontSize="16" letterSpacing="-0.25">MEDIA ANALYTICS</tspan>
            </text>
          </g>
        </g></g></g>
      </g>
    </svg>
  )
}
