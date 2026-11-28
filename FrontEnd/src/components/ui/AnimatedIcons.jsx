import React from 'react';

export function MovingTruckIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M1 9H6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="animate-air-flow-1" />
      <path d="M0 13H5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="animate-air-flow-2" />
      <path d="M2 17H7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="animate-air-flow-3" />

      <g className="animate-truck-bounce">
        <rect x="8" y="6" width="14" height="12" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10.5 9.5H19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.55" />
        <path
          d="M22 10H27.2C28.1 10 28.9 10.5 29.4 11.3L31.4 14.5C31.8 15.1 32 15.8 32 16.5V18H22V10Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M24 11.8H27.2L29 14.5H24V11.8Z" fill="currentColor" fillOpacity="0.35" />
        <line x1="7" y1="23.5" x2="33" y2="23.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.28" strokeDasharray="3 2" />
      </g>

      <g className="animate-wheel-spin">
        <circle cx="13" cy="20" r="3.1" fill="white" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
        <path d="M13 17.5V22.5M10.5 20H15.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      <g className="animate-wheel-spin">
        <circle cx="27" cy="20" r="3.1" fill="white" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
        <path d="M27 17.5V22.5M24.5 20H29.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function MovingCartIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Flowing Air Lines Behind Cart */}
      <path d="M1 10H5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="animate-air-flow-1" />
      <path d="M0.5 14H4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="animate-air-flow-2" />
      <path d="M2 18H6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className="animate-air-flow-3" />

      {/* Gliding & Tilting 3D Cart Body */}
      <g className="animate-cart-glide">
        <path
          d="M6.5 6H9.5L12 18H24.5L27 9.5H10.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 10H26.5L24.5 17.5H12L11 10Z"
          fill="currentColor"
          fillOpacity="0.16"
        />
        {/* Floating Package Inside Cart */}
        <rect
          x="15.5"
          y="4.5"
          width="5.5"
          height="4.5"
          rx="1"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.4"
          className="animate-item-drop"
        />
      </g>

      {/* Spinning Cart Wheels */}
      <g className="animate-wheel-spin">
        <circle cx="13.5" cy="22" r="2.4" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13.5 20V24M11.5 22H15.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </g>
      <g className="animate-wheel-spin">
        <circle cx="23" cy="22" r="2.4" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
        <path d="M23 20V24M21 22H25" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function AnimatedCodeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M9.5 9L4.5 14L9.5 19" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="animate-air-flow-1" />
      <path d="M18.5 9L23.5 14L18.5 19" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="animate-wave-1" />
      <path d="M15.5 7L12.5 21" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" className="animate-cursor-blink" />
    </svg>
  );
}

export function AnimatedDatabaseIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g className="animate-layer-top">
        <ellipse cx="14" cy="7.5" rx="8.5" ry="3.2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
      </g>
      <path d="M5.5 7.5V20.5C5.5 22.3 9.3 23.7 14 23.7C18.7 23.7 22.5 22.3 22.5 20.5V7.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.5 14C5.5 15.8 9.3 17.2 14 17.2C18.7 17.2 22.5 15.8 22.5 14" stroke="currentColor" strokeWidth="1.8" className="animate-pulse" />
      <circle cx="18.5" cy="11.2" r="1.1" fill="currentColor" className="animate-ping" />
    </svg>
  );
}

export function AnimatedTerminalIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="3.5" y="5" width="21" height="18" rx="3.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 10.5L12.5 14L8.5 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-truck-bounce" />
      <path d="M14.5 17.5H19.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" className="animate-cursor-blink" />
    </svg>
  );
}

export function AnimatedCpuIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="7" y="7" width="14" height="14" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <rect x="10.5" y="10.5" width="7" height="7" rx="1.5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.4" className="animate-pulse" />
      <g className="animate-wave-1">
        <path d="M11 4V7M17 4V7M11 21V24M17 21V24M4 11H7M4 17H7M21 11H24M21 17H24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function AnimatedPaletteIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g className="animate-icon-3d">
        <path
          d="M14 4C8.5 4 4 8.3 4 13.7C4 18.8 8 23 13 23C14.4 23 15.3 22.1 15.3 20.9C15.3 20.3 15.1 19.8 14.8 19.4C14.5 19 14.3 18.6 14.3 18.1C14.3 17 15.2 16.2 16.3 16.2H18.5C21.6 16.2 24 13.8 24 10.8C24 7 19.5 4 14 4Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="9.5" cy="12" r="1.4" fill="currentColor" className="animate-twinkle-1" />
        <circle cx="13.5" cy="8.8" r="1.4" fill="currentColor" className="animate-twinkle-2" />
        <circle cx="18.2" cy="10.8" r="1.4" fill="currentColor" className="animate-twinkle-1" />
      </g>
    </svg>
  );
}

export function AnimatedLayersIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M14 4.5L23.5 9.5L14 14.5L4.5 9.5L14 4.5Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="animate-layer-top" />
      <path d="M4.5 14L14 19L23.5 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 18.5L14 23.5L23.5 18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="animate-layer-bottom" />
    </svg>
  );
}

export function AnimatedBlocksIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="4.5" y="4.5" width="8.5" height="8.5" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" className="animate-layer-top" />
      <rect x="15" y="4.5" width="8.5" height="8.5" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" className="animate-item-drop" />
      <rect x="4.5" y="15" width="8.5" height="8.5" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
      <rect x="15" y="15" width="8.5" height="8.5" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.8" className="animate-layer-bottom" />
    </svg>
  );
}

export function AnimatedBotIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g className="animate-truck-bounce">
        <path d="M14 4V7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14" cy="3.5" r="1.4" fill="currentColor" className="animate-ping" />
        <rect x="5" y="8" width="18" height="14" rx="4" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="10.5" cy="14" r="1.5" fill="currentColor" className="animate-cursor-blink" />
        <circle cx="17.5" cy="14" r="1.5" fill="currentColor" className="animate-cursor-blink" />
        <path d="M10.5 18.2H17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function AnimatedSparklesIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M13 4L15 10.5L21.5 12.5L15 14.5L13 21L11 14.5L4.5 12.5L11 10.5L13 4Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        className="animate-twinkle-1"
      />
      <path
        d="M21.5 17L22.5 19.5L25 20.5L22.5 21.5L21.5 24L20.5 21.5L18 20.5L20.5 19.5L21.5 17Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        className="animate-twinkle-2"
      />
    </svg>
  );
}

export function AnimatedBriefcaseIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M5 24H23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.25" strokeDasharray="2 3" />
      <g className="animate-truck-bounce">
        <path d="M10 8V6.5C10 5.4 10.9 4.5 12 4.5H16C17.1 4.5 18 5.4 18 6.5V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="4" y="8" width="20" height="13.5" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 13.5C9 15.3 19 15.3 24 13.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="14" cy="14.3" r="1.6" fill="currentColor" className="animate-pulse" />
      </g>
    </svg>
  );
}

export function AnimatedUsersIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="14" cy="14" r="11.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3" className="animate-spin-slow" />
      <g className="animate-truck-bounce">
        <circle cx="11.5" cy="10" r="3.2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5.5 21C5.5 17.8 8.2 15.5 11.5 15.5C14.8 15.5 17.5 17.8 17.5 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="19.5" cy="11" r="2.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M19 16C21.3 16.4 23 18.2 23 20.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function AnimatedMegaphoneIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g className="animate-truck-bounce">
        <path d="M5 12L17 7.5V20.5L5 16V12Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8.5 17L10 22.5H13L11.5 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M20.5 10.5C22.2 12.2 22.2 15.8 20.5 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="animate-wave-1" />
      <path d="M23.8 8C26.7 11 26.7 17 23.8 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="animate-wave-2" />
    </svg>
  );
}

export function AnimatedHomeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g className="animate-truck-bounce">
        <path
          d="M4.5 13L14 4.5L23.5 13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-layer-top"
        />
        <path
          d="M7 11.5V22.5C7 23.1 7.4 23.5 8 23.5H20C20.6 23.5 21 23.1 21 22.5V11.5"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect
          x="11.5"
          y="16"
          width="5"
          height="7.5"
          rx="1.2"
          fill="currentColor"
          fillOpacity="0.32"
          stroke="currentColor"
          strokeWidth="1.4"
          className="animate-pulse"
        />
      </g>
      <circle cx="22.5" cy="6.5" r="1.4" fill="currentColor" className="animate-twinkle-1" />
    </svg>
  );
}

export function AnimatedPhoneIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <g className="animate-truck-bounce">
        <path
          d="M6.8 5.5H10.5L12.2 10L9.8 11.7C11 14.3 13.7 17 16.3 18.2L18 15.8L22.5 17.5V21.2C22.5 22.2 21.7 23 20.7 23C12.1 22.5 5.5 15.9 5 7.3C5 6.3 5.8 5.5 6.8 5.5Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <path d="M16.5 6.5C19 7 21 9 21.5 11.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="animate-wave-1" />
      <path d="M17.5 3.8C21.2 4.6 23.4 6.8 24.2 10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="animate-wave-2" />
    </svg>
  );
}
