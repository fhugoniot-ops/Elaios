interface MeanderDividerProps {
  className?: string;
}

export function MeanderDivider({ className = '' }: MeanderDividerProps) {
  return (
    <div
      className={`w-full max-w-6xl mx-auto px-6 sm:px-10 ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-[#B89758]/40" />
        <svg
          width="116"
          height="14"
          viewBox="0 0 116 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#B89758] shrink-0"
        >
          {/* Repeating classic Greek key meander motif inspired by the ELAIOS label */}
          <path
            d="M1 12H11V2H4V8H8V5M14 12H24V2H17V8H21V5M27 12H37V2H30V8H34V5M40 12H50V2H43V8H47V5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="square"
          />
          <circle cx="58" cy="7" r="1.75" fill="currentColor" />
          <path
            d="M66 12H76V2H69V8H73V5M79 12H89V2H82V8H86V5M92 12H102V2H95V8H99V5M105 12H115V2H108V8H112V5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="square"
          />
        </svg>
        <div className="flex-1 h-px bg-[#B89758]/40" />
      </div>
    </div>
  );
}
