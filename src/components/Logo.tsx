/**
 * BenSync Association logo: the BenSync wordmark with "ASSOCIATION" set
 * beneath it, spaced to span exactly the wordmark's width.
 *
 * `light` is for white backgrounds (navy "Ben", green "Sync");
 * `dark` is for navy backgrounds (white "Ben", mint "Sync").
 */
const WORDMARK_ASPECT = 720 / 167;

export default function Logo({
  variant = 'light',
  height = 30,
  className = '',
}: {
  variant?: 'light' | 'dark';
  height?: number;
  className?: string;
}) {
  const width = Math.round(height * WORDMARK_ASPECT);
  const src =
    variant === 'dark'
      ? '/brand/bensync-wordmark-reversed.png'
      : '/brand/bensync-wordmark.png';

  return (
    <span className={`inline-flex flex-col ${className}`} style={{ width }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="BenSync" width={width} height={height} className="block" />
      <svg
        viewBox={`0 0 ${width} 12`}
        width={width}
        height={12}
        className="block mt-[5px]"
        aria-label="Association"
        role="img"
      >
        <text
          x="0"
          y="10"
          textLength={width}
          lengthAdjust="spacing"
          fontSize="10.5"
          fontWeight="600"
          fill={variant === 'dark' ? '#c9d1d8' : '#6b7276'}
          style={{ fontFamily: 'inherit' }}
        >
          ASSOCIATION
        </text>
      </svg>
    </span>
  );
}
