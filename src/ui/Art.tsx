import type { Lab } from "../content";

// The same drawings identify each case in the library and on the bench.
export function Art({ kind }: { kind: Lab["view"]["kind"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 205"
      fill="none"
      stroke="#173a34"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        fill={
          kind === "shop"
            ? "#b5e8d8"
            : kind === "receipt"
              ? "#ffe2a0"
              : "#ccdafe"
        }
        stroke="none"
        d="M41 104C25 46 92 14 157 24S274 40 279 95 240 184 154 180 51 165 41 104"
      />
      <ellipse
        cx="163"
        cy="177"
        rx="115"
        ry="7"
        fill="#173a34"
        opacity=".12"
        stroke="none"
      />
      {kind === "shop" ? (
        <>
          <g transform="rotate(-14 128 90)">
            <rect x="89" y="36" width="76" height="97" rx="6" fill="white" />
            <rect x="86" y="30" width="76" height="97" rx="6" fill="#ffbe47" />
            <path d="M102 31v95M81 46h10m-10 16h10m-10 16h10m-10 16h10m-10 16h10" />
            <path fill="white" d="M113 46h36v23h-36z" />
            <path d="M120 55h21m-21 7h11" strokeWidth="2" />
          </g>
          <g transform="rotate(25 194 72)">
            <path fill="#f79577" d="M184 105V28q10-9 20 0v77l-10 18Z" />
            <path d="M184 38h20m-20 8h20m-10 0v58" />
          </g>
          <path d="M243 51h-17l-21 97H99" strokeWidth="6" />
          <path strokeWidth="9" d="M245 51h-13" />
          <path fill="#37b49d" d="M69 82h150l-11 53H89Z" />
          <path
            stroke="#fff"
            strokeWidth="5"
            d="M98 95l7 26m17-26 4 26m19-26v26m24-26-3 26m26-26-5 26"
          />
          {[113, 190].map((x) => (
            <g key={x}>
              <circle cx={x} cy="164" r="13" fill="white" />
              <circle cx={x} cy="164" r="5" fill="#173a34" />
            </g>
          ))}
          <path d="M45 110h15m-3 15h9m-29 0h7" />
        </>
      ) : kind === "receipt" ? (
        <g transform="rotate(-9 160 100)">
          <path
            fill="white"
            d="M100 22l15 9 15-9 15 9 15-9 15 9 15-9 15 9 15-9v156l-15-9-15 9-15-9-15 9-15-9-15 9-15-9-15 9z"
          />
          <path d="M121 53h41m-41 17h22m41 0h14m-77 15h32m31 0h14m-77 17h77m-77 31h17m-17 10h24" />
          <circle cx="205" cy="131" r="41" fill="#ffbb40" />
          <path d="M190 146l30-30" strokeWidth="6" />
          <circle cx="193" cy="119" r="6" />
          <circle cx="217" cy="143" r="6" />
        </g>
      ) : (
        <>
          <rect x="58" y="41" width="177" height="122" rx="10" fill="white" />
          <path d="M59 66h175M78 54h1m11 0h1m11 0h1M79 87h45m-45 20h56m-56 20h35" />
          <path d="M224 135l36 36" strokeWidth="19" />
          <path d="M224 135l36 36" strokeWidth="11" stroke="#ffb631" />
          <circle cx="195" cy="105" r="46" fill="#5ecdb6" />
          <circle cx="195" cy="105" r="35" fill="white" />
          <path d="M174 102q3-16 18-18" strokeWidth="6" />
        </>
      )}
      <path
        fill="white"
        d="M53 41l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM266 89l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"
      />
      <path d="M238 20l-6 10m20 0-10 6" />
    </svg>
  );
}
