interface IconProps {
  className?: string;
  size?: number;
}

export function RunicStar({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path 
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" 
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

export function NordicSword({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path 
        d="M5 20L19 6M8 20H6V18L18 6V4H20V6L8 18V20Z" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M17 7L20 4M4 20L7 17" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MagicRune({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path 
        d="M12 2L13 8L12 14L11 8L12 2Z" 
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path 
        d="M12 10L18 11L12 12L6 11L12 10Z" 
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor"/>
      <path 
        d="M16 6L14 10L16 6ZM8 6L10 10L8 6ZM16 18L14 14L16 18ZM8 18L10 14L8 18Z" 
        stroke="currentColor" 
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RunicClose({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path 
        d="M6 6L18 18M18 6L6 18" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    </svg>
  );
}

export function HandPointing({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path 
        d="M13 4.5V11.5M13 4.5C13 3.67 13.67 3 14.5 3C15.33 3 16 3.67 16 4.5V11.5M13 4.5C13 3.67 12.33 3 11.5 3C10.67 3 10 3.67 10 4.5V7.5M16 11.5V6.5C16 5.67 16.67 5 17.5 5C18.33 5 19 5.67 19 6.5V13C19 17.42 15.42 21 11 21C6.58 21 3 17.42 3 13V12C3 11.17 3.67 10.5 4.5 10.5C5.33 10.5 6 11.17 6 12V13M10 7.5V11.5M10 7.5V9.5C10 8.67 9.33 8 8.5 8C7.67 8 7 8.67 7 9.5V11.5M7 11.5V13" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.3"
      />
    </svg>
  );
}
