import React, { useId } from 'react';

/**
 * Delicate gold crown & acanthus filigree divider echoing the
 * interior scrollwork and 5-point star of the Park Victoria Hotel crest.
 */
export function RoyalFiligreeRule({ tone = 'gold', showCrown = false }) {
  const strokeColor = tone === 'dark' ? '#8C692A' : '#DFBF78';

  return (
    <div className="royal-filigree" aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 360 36"
        width="280"
        height="28"
        className="royal-filigree__svg"
      >
        <line x1="0" y1="18" x2="118" y2="18" stroke={strokeColor} strokeWidth="0.9" strokeOpacity="0.65" />
        <line x1="242" y1="18" x2="360" y2="18" stroke={strokeColor} strokeWidth="0.9" strokeOpacity="0.65" />

        <path
          d="M122 18 C130 18 134 11 142 11 C148 11 151 16 147 19 C144 21 140 19 141 16 M136 18 C144 22 152 24 160 18"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        <path
          d="M238 18 C230 18 226 11 218 11 C212 11 209 16 213 19 C216 21 220 19 219 16 M224 18 C216 22 208 24 200 18"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {showCrown ? (
          <g transform="translate(167, 5)" fill="none" stroke={strokeColor} strokeWidth="1.25">
            <path d="M2 19 L5 8 L10 14 L13 5 L16 14 L21 8 L24 19 Z" fill={strokeColor} fillOpacity="0.22" />
            <rect x="2" y="20" width="22" height="3" fill={strokeColor} fillOpacity="0.4" />
            <circle cx="5" cy="7" r="1.1" fill={strokeColor} />
            <circle cx="13" cy="4" r="1.2" fill={strokeColor} />
            <circle cx="21" cy="7" r="1.1" fill={strokeColor} />
          </g>
        ) : (
          <polygon
            points="180,10 182.2,15.4 188,15.8 183.5,19.4 185,25 180,21.8 175,25 176.5,19.4 172,15.8 177.8,15.4"
            fill={strokeColor}
          />
        )}
      </svg>
    </div>
  );
}

/**
 * Rich, multi-toned antique gold Victorian baroque frieze border
 * with repeating acanthus rosettes, beveled gold moldings, and
 * a centered royal crown & star medallion.
 */
export function GoldenFriezeBorder() {
  const uid = useId().replace(/:/g, '');
  const patId = `gfOrnate-${uid}`;
  const gradId = `gfGold-${uid}`;
  const darkGradId = `gfBronze-${uid}`;

  return (
    <div className="golden-frieze" aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="34"
        preserveAspectRatio="none"
        className="golden-frieze__svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F1DA9B" />
            <stop offset="45%" stopColor="#C9A252" />
            <stop offset="100%" stopColor="#866226" />
          </linearGradient>
          <linearGradient id={darkGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFBF78" />
            <stop offset="100%" stopColor="#7C5A21" />
          </linearGradient>
          <pattern id={patId} width="84" height="34" patternUnits="userSpaceOnUse">
            {/* Deep Charcoal Molded Frieze Channel */}
            <rect width="84" height="34" fill="#111417" />

            {/* Top & Bottom Beveled Triple Gold Moldings */}
            <line x1="0" y1="1.5" x2="84" y2="1.5" stroke="#DFBF78" strokeWidth="1.5" />
            <line x1="0" y1="4.5" x2="84" y2="4.5" stroke="#8C692A" strokeWidth="0.9" />
            <line x1="0" y1="29.5" x2="84" y2="29.5" stroke="#8C692A" strokeWidth="0.9" />
            <line x1="0" y1="32.5" x2="84" y2="32.5" stroke="#DFBF78" strokeWidth="1.5" />

            {/* Symmetrical Baroque Acanthus Scrollwork */}
            <path
              d="M6 17 C12 9 22 8 27 14 C30 17 28 22 24 22 C20 22 19 18 22 16
                 M6 17 C12 25 22 26 27 20
                 M78 17 C72 9 62 8 57 14 C54 17 56 22 60 22 C64 22 65 18 62 16
                 M78 17 C72 25 62 26 57 20"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1.45"
              strokeLinecap="round"
            />
            {/* Secondary Inner Leaf Tendrils */}
            <path
              d="M14 11 C18 11 20 13 21 15 M14 23 C18 23 20 21 21 19
                 M70 11 C66 11 64 13 63 15 M70 23 C66 23 64 21 63 19"
              fill="none"
              stroke="#A68038"
              strokeWidth="0.95"
              strokeLinecap="round"
            />

            {/* Center 8-Petal Gold Rosette Medallion */}
            <g transform="translate(42, 17)">
              <polygon
                points="0,-9 2.4,-2.4 9,0 2.4,2.4 0,9 -2.4,2.4 -9,0 -2.4,-2.4"
                fill={`url(#${gradId})`}
                stroke="#5A4014"
                strokeWidth="0.5"
              />
              <polygon
                points="0,-6 1.8,-1.8 6,0 1.8,1.8 0,6 -1.8,1.8 -6,0 -1.8,-1.8"
                fill="#13171A"
                transform="rotate(45)"
              />
              <circle cx="0" cy="0" r="2.6" fill="#F1DA9B" />
            </g>

            {/* Seam Joining Stud */}
            <polygon points="0,13 3.5,17 0,21" fill={`url(#${darkGradId})`} />
            <polygon points="84,13 80.5,17 84,21" fill={`url(#${darkGradId})`} />
            <circle cx="6" cy="17" r="1.4" fill="#F1DA9B" />
            <circle cx="78" cy="17" r="1.4" fill="#F1DA9B" />
          </pattern>
        </defs>
        <rect width="100%" height="34" fill={`url(#${patId})`} />
      </svg>

      {/* Centered Royal Star Cartouche */}
      <div className="golden-frieze__center">
        <svg viewBox="0 0 120 34" width="120" height="34">
          <polygon
            points="8,17 20,5 100,5 112,17 100,29 20,29"
            fill="#111417"
            stroke="#DFBF78"
            strokeWidth="1.3"
          />
          <polygon
            points="13,17 22,8 98,8 107,17 98,26 22,26"
            fill="none"
            stroke="#8C692A"
            strokeWidth="0.8"
          />
          <path
            d="M26 17 C31 12 37 12 41 16 C43 18 41 21 38 20 M94 17 C89 12 83 12 79 16 C77 18 79 21 82 20"
            fill="none"
            stroke="#DFBF78"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Mini Crown & Star */}
          <path
            d="M49 21 L51.5 12.5 L56 17 L60 10 L64 17 L68.5 12.5 L71 21 Z"
            fill="#DFBF78"
            fillOpacity="0.9"
            stroke="#5A4014"
            strokeWidth="0.6"
          />
          <rect x="49" y="22" width="22" height="2.4" fill="#C9A252" />
        </svg>
      </div>
    </div>
  );
}

function OrnateCornerSvg({ className, gradId }) {
  return (
    <svg className={className} viewBox="0 0 96 96" width="84" height="84">
      {/* Sharp 90° Outer & Inner Molded Gold Frame Corners */}
      <path d="M1.5 94 V1.5 H94" fill="none" stroke={`url(#${gradId})`} strokeWidth="2.2" />
      <path d="M8 86 V8 H86" fill="none" stroke="#8C692A" strokeWidth="1" />
      <path d="M14 76 V14 H76" fill="none" stroke="#DFBF78" strokeWidth="0.7" strokeOpacity="0.6" />

      {/* Sculpted Baroque Acanthus Corner Flourish */}
      <path
        d="M14 60 C14 34 34 14 60 14"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M18 48 C24 44 26 36 22 30 C19 25 25 19 30 22 C36 26 44 24 48 18"
        fill="none"
        stroke="#DFBF78"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Curling Leaf Volutes */}
      <path
        d="M14 68 C22 68 26 62 23 56 C21 52 17 54 18 57
           M68 14 C68 22 62 26 56 23 C52 21 54 17 57 18
           M24 24 L42 42"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Corner Floral Rosette Stud */}
      <g transform="translate(21, 21)">
        <polygon
          points="0,-9 2.6,-2.6 9,0 2.6,2.6 0,9 -2.6,2.6 -9,0 -2.6,-2.6"
          fill={`url(#${gradId})`}
          stroke="#4F3710"
          strokeWidth="0.6"
        />
        <circle cx="0" cy="0" r="2.8" fill="#F5E2AA" />
      </g>
      <circle cx="42" cy="42" r="2.2" fill="#DFBF78" />
    </svg>
  );
}

/**
 * Ornate 90-degree antique gold architectural inset frame with
 * sculpted baroque acanthus corner brackets and centered crest medallions
 * rendered inside dark background sections.
 */
export function GoldenSectionFrame() {
  const uid = useId().replace(/:/g, '');
  const gradId = `gsfGold-${uid}`;

  return (
    <div className="golden-section-frame" aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3DC9F" />
            <stop offset="48%" stopColor="#C8A04C" />
            <stop offset="100%" stopColor="#856022" />
          </linearGradient>
        </defs>
      </svg>

      <OrnateCornerSvg className="golden-corner golden-corner--tl" gradId={gradId} />
      <OrnateCornerSvg className="golden-corner golden-corner--tr" gradId={gradId} />
      <OrnateCornerSvg className="golden-corner golden-corner--bl" gradId={gradId} />
      <OrnateCornerSvg className="golden-corner golden-corner--br" gradId={gradId} />

      {/* Top & Bottom Centered Filigree Cartouches */}
      <svg className="golden-edge-crest golden-edge-crest--top" viewBox="0 0 220 28" width="220" height="28">
        <path
          d="M10 14 H76 M144 14 H210"
          stroke="#9E7936"
          strokeWidth="0.9"
        />
        <path
          d="M68 14 C75 6 86 6 92 12 C95 15 92 19 88 18 M152 14 C145 6 134 6 128 12 C125 15 128 19 132 18"
          fill="none"
          stroke="#DFBF78"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <polygon points="110,4 121,14 110,24 99,14" fill="#13171A" stroke="#DFBF78" strokeWidth="1.2" />
        <polygon
          points="110,8 111.7,12.2 116,12.6 112.7,15.4 113.8,19.6 110,17.2 106.2,19.6 107.3,15.4 104,12.6 108.3,12.2"
          fill="#F3DC9F"
        />
      </svg>

      <svg className="golden-edge-crest golden-edge-crest--bottom" viewBox="0 0 220 28" width="220" height="28">
        <path d="M10 14 H76 M144 14 H210" stroke="#9E7936" strokeWidth="0.9" />
        <path
          d="M68 14 C75 22 86 22 92 16 C95 13 92 9 88 10 M152 14 C145 22 134 22 128 16 C125 13 128 9 132 10"
          fill="none"
          stroke="#DFBF78"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <polygon points="110,4 121,14 110,24 99,14" fill="#13171A" stroke="#DFBF78" strokeWidth="1.2" />
        <polygon
          points="110,8 111.7,12.2 116,12.6 112.7,15.4 113.8,19.6 110,17.2 106.2,19.6 107.3,15.4 104,12.6 108.3,12.2"
          fill="#F3DC9F"
        />
      </svg>
    </div>
  );
}
