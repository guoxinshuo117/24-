interface InkWashBgProps {
  className?: string;
}

export default function InkWashBg({ className = '' }: InkWashBgProps) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute -left-[18vw] top-[8vh] h-[54rem] w-[54rem] max-w-none opacity-[0.18] blur-[0.3px]"
        viewBox="0 0 800 800"
        role="img"
      >
        <filter id="ink-cloud-a">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves="3"
            seed="21"
          />
          <feDisplacementMap in="SourceGraphic" scale="46" />
        </filter>
        <path
          filter="url(#ink-cloud-a)"
          fill="var(--season-primary)"
          d="M168 400c-28-96 48-210 155-230 98-18 151 37 206 37 69 0 130-42 181 9 56 57 27 176-41 227-57 43-112 27-166 76-59 52-62 127-134 132-76 6-116-73-142-121-25-47-43-75-59-130Z"
        />
      </svg>
      <svg
        className="absolute -right-[20vw] bottom-[-10vh] h-[48rem] w-[48rem] max-w-none opacity-[0.16]"
        viewBox="0 0 800 800"
        role="img"
      >
        <filter id="ink-cloud-b">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018"
            numOctaves="4"
            seed="67"
          />
          <feDisplacementMap in="SourceGraphic" scale="54" />
        </filter>
        <path
          filter="url(#ink-cloud-b)"
          fill="var(--season-accent)"
          d="M642 373c42 91-39 209-143 228-84 16-126-27-188-17-75 12-118 86-181 47-65-40-65-157-12-223 47-60 107-62 148-124 46-70 19-137 83-173 67-39 154 16 199 69 41 48 68 139 94 193Z"
        />
      </svg>
    </div>
  );
}
