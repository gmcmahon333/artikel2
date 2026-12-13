import React from "react";

const PATHS = {
  chef: "M10 23v-7c-5 0-6-7 0-9a6 6 0 0 1 12 0c6 2 5 9 0 9v7H10Zm0-3h12m-7-7v4m4-4v4",
  people: "M5 26v-3a5 5 0 0 1 10 0v3m2 0v-2a5 5 0 0 1 10 0v2M13 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 1a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  shirt: "M10 10l6-4 6 4 6 5-4 5-3-2v8H11v-8l-3 2-4-5 6-5Zm3-2 3 5 3-5",
  salad: "M4 16h24c-1 5-5 9-9 10h-6c-4-1-8-5-9-10Zm6 0c-4-1-5-5-4-8 4 0 7 2 8 6m1 2c0-5 3-9 8-10 0 5-2 8-5 10",
  tent: "M3 25 16 6l13 19H3Zm13-19v19m0-10 6 10M5 25H2m28 0h-3",

  bra: "M6 7l2 9m18-9-2 9M5 24v-8c2-4 7-4 11 4 4-8 9-8 11-4v8H5Zm0-4c4 4 8 4 11 0 3 4 7 4 11 0",
  farm: "M4 26h24M8 26V13l8-7 8 7v13m-11 0v-8h6v8M11 13h10",
  boat: "M5 21h22l-4 6H9l-4-6ZM16 5v16M6 18l8-10v10H6Zm13-8 6 8h-6",
  broken: "M6 6h20v20H6zM17 6l-4 8 6 3-5 9",
  bulb: "M12 23v-3a7 7 0 1 1 8 0v3h-8Zm1 4h6m-3-4v-5M4 13H2m28 0h-2M16 3V1",
  hat: "M8 19 11 8c3 3 7 3 10 0l3 11m-16 0c-5 1-6 3-4 5 4 3 20 3 24 0 2-2 1-4-4-5m-16 0c4 2 12 2 16 0",
  pants: "M8 5h16l3 22h-8l-3-12-3 12H5L8 5Zm0 5h16m-8 0v5",
  knife: "M6 21 20 7c3-2 5-2 7-2-1 5-2 8-7 12l-5 1-8 9-3-3 2-3Z",
  sunrise: "M4 23h24M9 23a7 7 0 1 1 14 0M16 6v4M6 11l3 3m17-3-3 3M3 17h4m18 0h4",
  citrus: "M15 11c-8-3-11 5-9 11 2 5 7 5 10 4 5 2 9-2 10-7s-4-11-11-8Zm1 0c0-4 4-6 8-6-1 4-3 6-8 6Z",
  pin: "M23 12c0 5-7 13-7 13S9 17 9 12a7 7 0 0 1 14 0Zm-5 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM6 23l-2 4h24l-2-4",
  mail: "M5 8h22v16H5zM5 9l11 9L27 9",
  bowl: "M4 16h24c-1 5-5 9-9 10h-6c-4-1-8-5-9-10Zm15 0 5-9m-10 6 1-4",
  rice: "M4 16h24c-1 5-5 9-9 10h-6c-4-1-8-5-9-10Zm4-5 2-2m5 2 2-3m4 4 2-2",
  pen: "M6 22 21 7l4 4-15 15-5 1 1-5ZM18 10l4 4m-3 12h8",
  cup: "M6 14h17v6a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6v-6Zm17 2h3a3 3 0 0 1 0 6h-4M4 28h23M12 6c-2 2 2 3 0 5m6-5c-2 2 2 3 0 5",
  weather: "M7 15a6 6 0 1 1 10-6m-4-5V2M6 6 4 4M2 12h3m4 11a4 4 0 0 1 1-8 6 6 0 0 1 11-1 5 5 0 0 1 7 5c0 2-2 4-4 4H9Z",
  worm: "M5 23c1 4 8 3 10-2l4-10c2-5 9-3 9 1 0 3-2 4-4 4m-18 4 2 1m7-2 2 1m3-8 2 1m3-2h.01",

  "quarter-note": "M18 21V5",
  receipt: "M8 4h16v24l-4-3-4 3-4-3-4 3V4Zm5 7h.01m6 7h.01m-6 0 6-7",
  leader: "M11 23v-3a5 5 0 0 1 10 0v3m-18 0v-2a3 3 0 0 1 5-2m21 4v-2a3 3 0 0 0-5-2M19 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm20 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  pay: "M6 9h20v17H6zM6 14h20M11 6v5m10-5v5m-3 6c-4-2-5 6 0 5m-6-2h5",
  district: "M4 14l6-6 6 6m-10-2v8h8v-8m4 7 5-5 5 5m-9-1v8h8v-8M4 26h10M20 7h8",
  part: "M14 4a12 12 0 1 0 12 14H14V4Zm4 0a12 12 0 0 1 10 10H18V4Z",
  child: "M9 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 4v5m-4-6 4 2 4-2m-4 6-2 4m2-4 2 4m10-13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 4v5m-4-7 4 2 6-2m-6 7-3 4m3-4 3 4",
  wheat: "M7 26 24 8m-12 13c-4-1-6-5-5-8 4 0 7 3 5 8Zm0 0c1-5 5-7 9-5-1 4-4 6-9 5ZM18 15c-4-1-5-5-4-8 4 1 6 4 4 8Zm2-2c0-5 3-7 7-8 0 4-3 8-7 8Z",
  hallway: "M4 5l8 7h8l8-7M4 27l8-7h8l8 7M12 12v8m8-8v8M7 9v15m18-15v15",
  gate: "M5 25V7m22 18V7M5 11l11 4 11-4m-22 9 11 4 11-4M16 15v9m-6-11v9m12-9v9",
  male: "M13 24a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-12 7-7m-6 0h6v6",
  female: "M16 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0 0v7m-4-3h8",
  shop: "M6 26h21M8 26v-8h17v8m-9-8v-6h7v6m-6-6V8h7m-15 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
};

export default function SenseIcon({ visual, small = false }) {
  return (
    <svg className={small ? "card__sense-icon card__sense-icon--gender" : "card__sense-icon"} viewBox="0 0 32 32" role="img" aria-label={visual.description}>
      {visual.icon === "quarter-note" && (
        <ellipse cx="13.8" cy="22" rx="4.9" ry="3.25" transform="rotate(-20 13.8 22)" fill="currentColor" />
      )}
      <path d={PATHS[visual.icon]} fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
