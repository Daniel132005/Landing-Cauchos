import React from 'react';

export const TechnicalWallpaper: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="tire-tread"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            {/* Two continuous vertical drainage channels */}
            <line
              x1="42"
              y1="0"
              x2="42"
              y2="120"
              stroke="#0F1115"
              strokeWidth="1.5"
              strokeOpacity="0.06"
            />
            <line
              x1="58"
              y1="0"
              x2="58"
              y2="120"
              stroke="#0F1115"
              strokeWidth="1.5"
              strokeOpacity="0.06"
            />

            {/* Left outer shoulder: angled solid tread blocks (x=24..40) */}
            <g fill="#0F1115" fillOpacity="0.045">
              <polygon points="24,10 40,6 40,22 24,26" />
              <polygon points="24,40 40,36 40,52 24,56" />
              <polygon points="24,70 40,66 40,82 24,86" />
              <polygon points="24,100 40,96 40,112 24,116" />

              {/* Right outer shoulder: staggered angled solid tread blocks (x=60..76) */}
              <polygon points="60,21 76,25 76,41 60,37" />
              <polygon points="60,51 76,55 76,71 60,67" />
              <polygon points="60,81 76,85 76,101 60,97" />
              <polygon points="60,111 76,115 76,120 60,120" />
              <polygon points="60,0 76,0 76,11 60,7" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tire-tread)" />
      </svg>

      {/* Soft Top Radial Depth Mask */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 15%, rgba(0, 71, 255, 0.05), transparent 60%)',
        }}
      />
    </div>
  );
};
