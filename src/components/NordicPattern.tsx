interface NordicPatternProps {
  type?: 'rune' | 'knotwork' | 'border';
  size?: number;
  opacity?: number;
}

export function NordicPattern({ type = 'rune', size = 32, opacity = 0.3 }: NordicPatternProps) {
  const patterns = {
    rune: (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" opacity={opacity}>
        <path d="M16 4 L16 28 M10 12 L16 8 L22 12 M12 20 L16 16 L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    knotwork: (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" opacity={opacity}>
        <path d="M4 16 Q8 8 16 8 Q24 8 28 16 Q24 24 16 24 Q8 24 4 16 Z M10 16 Q12 12 16 12 Q20 12 22 16 Q20 20 16 20 Q12 20 10 16 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    border: (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" opacity={opacity}>
        <path d="M2 16 L6 12 L10 16 L14 12 L18 16 L22 12 L26 16 L30 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M2 20 L6 16 L10 20 L14 16 L18 20 L22 16 L26 20 L30 16" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    )
  };

  return patterns[type];
}

export function RuneBorder({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-2 flex justify-around text-gray-600">
        <NordicPattern type="border" size={48} opacity={0.25} />
        <NordicPattern type="border" size={48} opacity={0.25} />
        <NordicPattern type="border" size={48} opacity={0.25} />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-2 flex justify-around text-gray-600 rotate-180">
        <NordicPattern type="border" size={48} opacity={0.25} />
        <NordicPattern type="border" size={48} opacity={0.25} />
        <NordicPattern type="border" size={48} opacity={0.25} />
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-2 flex flex-col justify-around text-gray-600 -rotate-90">
        <NordicPattern type="rune" size={24} opacity={0.2} />
        <NordicPattern type="rune" size={24} opacity={0.2} />
        <NordicPattern type="rune" size={24} opacity={0.2} />
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-2 flex flex-col justify-around text-gray-600 rotate-90">
        <NordicPattern type="rune" size={24} opacity={0.2} />
        <NordicPattern type="rune" size={24} opacity={0.2} />
        <NordicPattern type="rune" size=
{24} opacity={0.2} />
      </div>
    </div>
  );
}
