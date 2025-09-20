function Pikachu({ size = 24 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className="lucide lucide-pikachu-icon lucide-pikachu"
      viewBox={`0 0 ${size} ${size}`}
    >
      <defs>
        <clipPath id="a">
          <circle cx={size / 2} cy={size / 2} r={size / 3}></circle>
        </clipPath>
        <mask id="b" style={{ maskType: "luminance" }}>
          <rect width="100%" height="100%" fill="#fff"></rect>
          <ellipse
            cx={size / 2}
            cy={size / 2 + size / 12}
            fill="#000"
            stroke="#000"
            rx="5"
            ry="3"
          ></ellipse>
          <g stroke="#000" clipPath="url(#a)">
            <ellipse
              cx="7"
              cy="9"
              rx="0.5"
              ry="4"
              transform="rotate(-45 7 9)"
            ></ellipse>
            <ellipse
              cx="17"
              cy="9"
              rx="0.5"
              ry="4"
              transform="rotate(45 17 9)"
            ></ellipse>
          </g>
        </mask>
      </defs>
      <g fill="currentColor" mask="url(#b)">
        <ellipse cx="12" cy="14" rx="7" ry="5"></ellipse>
        <ellipse
          cx="7"
          cy="9"
          rx="2.5"
          ry="6"
          transform="rotate(-45 7 9)"
        ></ellipse>
        <ellipse
          cx="17"
          cy="9"
          rx="2.5"
          ry="6"
          transform="rotate(45 17 9)"
        ></ellipse>
      </g>
      <g strokeWidth="1">
        <circle cx="8.5" cy="15.5" r="0.5"></circle>
        <circle cx="15.5" cy="15.5" r="0.5"></circle>
      </g>
    </svg>
  );
}

export default Pikachu;
