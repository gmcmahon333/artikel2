import React from "react";

import { SENSE_ICON_PATHS } from "../lib/senseIconPaths.js";

export default function SenseIcon({ visual, small = false }) {
  return (
    <svg className={small ? "card__sense-icon card__sense-icon--gender" : "card__sense-icon"} viewBox="0 0 32 32" role="img" aria-label={visual.description}>
      {visual.icon === "quarter-note" && (
        <ellipse cx="13.8" cy="22" rx="4.9" ry="3.25" transform="rotate(-20 13.8 22)" fill="currentColor" />
      )}
      {visual.icon === "orange-swatch" && <rect x="7" y="7" width="18" height="18" fill="#f48333" />}
      {visual.icon === "denim" && <rect x="7" y="7" width="18" height="18" fill="#638eb7" />}
      <path d={SENSE_ICON_PATHS[visual.icon]} fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
