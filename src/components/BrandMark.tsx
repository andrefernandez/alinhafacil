import React from 'react';

interface BrandMarkProps {
  size?: number;
}

/**
 * Geometric reinterpretation of Alinha Face's vertical-split facial profile
 * silhouette, built strictly in DESIGN.md monochrome tones (ink + muted)
 * with flat angular geometry and zero gradients.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left isometric structural plane (Studio Ink) */}
    <path
      d="M13.2 3L5 7.4V20.6L13.2 25V3Z"
      fill="currentColor"
    />
    {/* Right aligned facial profile plane (Slate Muted) */}
    <path
      d="M14.8 3L22.6 7.4L20.4 12.2L23 15.2L20.1 17.6L21.2 20.6L14.8 25V3Z"
      fill="var(--color-muted)"
      fillOpacity="0.55"
    />
    {/* Vertical precision alignment line */}
    <rect x="13.5" y="2" width="1" height="24" fill="var(--color-accent-link)" />
  </svg>
);
