"use client";

interface SFIconProps {
  name: string;
  size?: number;
  weight?: "ultralight" | "thin" | "light" | "regular" | "medium" | "semibold" | "bold" | "heavy" | "black";
  className?: string;
}

// SF Symbol-style SVG icons (Apple-inspired but web-safe)
const iconMap: Record<string, string> = {
  // Dashboard & Navigation
  "bolt.fill": `<path d="M8 2L3 7h3v6l5-5H8V2z" fill="currentColor"/>`,
  "calendar": `<path d="M4 4V2a1 1 0 0 1 2 0v2h4V2a1 1 0 0 1 2 0v2h1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1zm0 4v8h8V8H4zm2 2h1v1H6v-1zm3 0h1v1H9v-1zm-3 3h1v1H6v-1zm3 0h1v1H9v-1z" fill="currentColor"/>`,
  "book.closed.fill": `<path d="M4 2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4zm0 2h8v12H4V4z" fill="currentColor"/>`,
  "brain.head.profile": `<path d="M8 2a6 6 0 0 1 6 6c0 1.5-.5 2.9-1.3 4l.8.8a1 1 0 0 1-1.4 1.4l-.8-.8A6 6 0 0 1 8 14a6 6 0 0 1-6-6 6 6 0 0 1 6-6zm0 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4z" fill="currentColor"/>`,
  "doc.text.fill": `<path d="M5 2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H5zm0 2h6v12H5V4zm1 2v1h4V6H6zm0 2v1h4V8H6zm0 2v1h2v-1H6z" fill="currentColor"/>`,
  "cross.vial.fill": `<path d="M8 2v2h2a1 1 0 0 1 0 2H8v2h2a1 1 0 0 1 0 2H8v2h2a1 1 0 0 1 0 2H8v2a1 1 0 0 1-2 0v-2H4a1 1 0 0 1 0-2h2V8H4a1 1 0 0 1 0-2h2V4H4a1 1 0 0 1 0-2h2V2a1 1 0 0 1 2 0z" fill="currentColor"/>`,
  "magnifyingglass": `<path d="M8 2a6 6 0 1 0 3.9 10.5l3.8 3.8a1 1 0 0 0 1.4-1.4l-3.8-3.8A6 6 0 0 0 8 2zM8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" fill="currentColor"/>`,
  "gearshape.fill": `<path d="M8.5 2a1.5 1.5 0 0 0-1 0l-.5.2-.3.5L6.2 4l-.5.2-.6-.3L3.3 3l-.5.5-.9.8-.5.5.9 1.8-.3.6L4 7.8l.2.5-.2.5-.5.2-2.3.5-.5.8-.5.9.5.5 1.8-.9.6.3.2.5.5 2.3.8.5.9-.5.5-.5-1.8-.9.6-.3.5-.2.5.2.6.3L8 12l.5-.5.9-.8.5-.5-.9-1.8.3-.6L12 7.8l-.2-.5.2-.5.5-.2 2.3-.5.5-.8.5-.9-.5-.5-1.8.9-.6-.3L12 5.2l-.5-2.3-.8-.5-.9.5-.5.5 1.8.9-.6.3-.5.2-.5-.2-.6-.3L8.5 2zm-.5 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill="currentColor"/>`,
  
  // Theme & UI
  "moon.fill": `<path d="M8 2a6 6 0 0 1 4.5 10.1A5 5 0 0 1 6.4 3.9 6 6 0 0 1 8 2z" fill="currentColor"/>`,
  "sun.max.fill": `<path d="M8 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM1 8a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2H2a1 1 0 0 1-1-1zm11 0a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1zM8 1a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0V2a1 1 0 0 1 1-1zm0 11a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0v-1a1 1 0 0 1 1-1zM3.5 4.9a1 1 0 0 1 1.4-1.4l.7.7a1 1 0 0 1-1.4 1.4l-.7-.7zm7.1 7.1a1 1 0 0 1 1.4-1.4l.7.7a1 1 0 0 1-1.4 1.4l-.7-.7zm0-7.1a1 1 0 0 1 .7-1.7 1 1 0 0 1 .7.3l.7.7a1 1 0 0 1-1.4 1.4l-.7-.7zM4.9 12.5a1 1 0 0 1 0-1.4l.7-.7a1 1 0 0 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0z" fill="currentColor"/>`,

  // Journal & Mood Icons
  "face.smiling": `<path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6.5 7a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm3 0a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zM8 9.5c1 0 1.5.5 1.5 1s-.5 1-1.5 1-1.5-.5-1.5-1 .5-1 1.5-1z" fill="currentColor"/>`,
  "moon.zzz.fill": `<path d="M8 1a7 7 0 0 1 6 10.5A6 6 0 0 1 6.5 3 7 7 0 0 1 8 1zm5 1h1v.5H12v-.5zm0 1.5h.5V4H12v-.5zM13 5h1v.5h-1V5z" fill="currentColor"/>`,
  "heart.fill": `<path d="M8 13.5a1 1 0 0 1-.7-.3l-5-5A3.5 3.5 0 0 1 7.2 3.3a3.5 3.5 0 0 1 4.9 0 3.5 3.5 0 0 1 0 4.9l-5 5a1 1 0 0 1-.7.3z" fill="currentColor"/>`,
  "flame.fill": `<path d="M8 2c2 1.5 3 3 3 4.5a3 3 0 1 1-6 0c0-1 .5-2 1.5-3C7 2.5 7.5 2 8 2z" fill="currentColor"/>`,
  "target": `<path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="currentColor"/>`,
  "sparkles": `<path d="M8 1l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2zM4 5l.5 1L5 6.5 4.5 6 4 5zM12 9l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5.5-1z" fill="currentColor"/>`,

  // Status & Health Icons  
  "checkmark.circle.fill": `<path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zm2.5 4.5L7 10l-1.5-1.5 1-1L7 8l2.5-2.5 1 1z" fill="currentColor"/>`,
  "exclamationmark.triangle.fill": `<path d="M8 2L2 13h12L8 2zm0 4a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V7a1 1 0 0 1 1-1zm0 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="currentColor"/>`,
  "xmark.circle.fill": `<path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zM6 6l1 1-1 1 1 1 1-1 1 1 1-1-1-1 1-1-1-1-1 1-1-1-1 1z" fill="currentColor"/>`,
  "chart.line.uptrend.xyaxis": `<path d="M2 13v-1h12v1H2zm0-2V3h1v8H2zm3-4v4h1V7H5zm3-2v6h1V5H8zm3 1v5h1V6h-1z" fill="currentColor"/>`,
  "waveform.path.ecg": `<path d="M2 8h2l1-3 2 6 1-2h2l1-3 2 6 1-2h2v1h-2.5l-.5 1-2-6-1 3h-2l-.5 1-2-6-1 3H2V8z" fill="currentColor"/>`,

  // Calendar & Time  
  "clock": `<path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 1v3h2v1H7V5h1z" fill="currentColor"/>`,
  "calendar.badge.plus": `<path d="M3 4V2a1 1 0 0 1 2 0v2h4V2a1 1 0 0 1 2 0v2h1a2 2 0 0 1 2 2v4a3 3 0 0 0-2 0V8H3v6h5a3 3 0 0 0 0 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1zm10 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 .5v1h-.5a.5.5 0 0 0 0 1h.5v1a.5.5 0 0 0 1 0v-1h.5a.5.5 0 0 0 0-1H14v-1a.5.5 0 0 0-1 0z" fill="currentColor"/>`,
  
  // Misc Content
  "text.alignleft": `<path d="M2 3h8v1H2V3zm0 3h12v1H2V6zm0 3h8v1H2V9zm0 3h12v1H2v-1z" fill="currentColor"/>`,
  "folder.fill": `<path d="M2 4a2 2 0 0 1 2-2h3l1 1h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4z" fill="currentColor"/>`,
  "star.fill": `<path d="M8 1l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4l2-4z" fill="currentColor"/>`,
  "cart.fill": `<path d="M1 1h2l.4 2H13a1 1 0 0 1 1 1.2l-1 4a1 1 0 0 1-1 .8H5.4L5 11h7a1 1 0 0 1 0 2H4.6a1 1 0 0 1-1-.8L2.2 3H1a1 1 0 0 1 0-2zm4.5 11a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill="currentColor"/>`,
  "cloud.fill": `<path d="M8 3a5 5 0 0 1 4.9 4.1A3 3 0 0 1 13 13H4a3 3 0 0 1-1-5.8A5 5 0 0 1 8 3z" fill="currentColor"/>`,
  "square": `<rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/>`,
  "checkmark.square.fill": `<rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor"/><path d="M5.5 8l2 2 3.5-4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  "trash.fill": `<path d="M5.5 2a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1H13a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2h2.5zM4 5h8l-.5 8a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2L4 5z" fill="currentColor"/>`,
  "plus": `<path d="M8 2v5h5v2H8v5H6V9H1V7h5V2h2z" fill="currentColor"/>`,
  "minus": `<path d="M2 7h12v2H2V7z" fill="currentColor"/>`,
  "arrow.right": `<path d="M6 3l5 5-5 5V9H2V7h4V3z" fill="currentColor"/>`,
};

export default function SFIcon({ name, size = 16, weight: _weight = "regular", className = "" }: SFIconProps) {
  const iconPath = iconMap[name] || iconMap["gearshape.fill"]; // fallback to gear

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`sf-icon ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      data-weight={_weight}
      role="img"
      aria-label={name}
    >
      <g dangerouslySetInnerHTML={{ __html: iconPath }} />
    </svg>
  );
}
