import React from 'react';

export function BrandLogo({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 4L8 13.5V30.5C8 45.8 18.2 57.6 32 61C45.8 57.6 56 45.8 56 30.5V13.5L32 4Z"
        fill="#0B6B6E"
        stroke="#C9A24B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <g stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round">
        <line x1="21" y1="18" x2="21" y2="27" />
        <line x1="26.5" y1="16" x2="26.5" y2="27" />
        <line x1="32" y1="15" x2="32" y2="27" />
        <line x1="37.5" y1="16" x2="37.5" y2="27" />
        <line x1="43" y1="18" x2="43" y2="27" />
      </g>
      <path
        d="M21 37.5L28.5 45L44 30"
        stroke="#C9A24B"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
