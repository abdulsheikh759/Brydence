import React from "react"

export function Logo({ className = "", iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Custom Bird SVG based on the reference image */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M28.5 13.5C28.5 13.5 32 14.5 35 18C35 18 31 19 28 22C28 22 26 26 23 27.5C23 27.5 19 29.5 16 28C16 28 12.5 26.5 11.5 22C11.5 22 9.5 18 11.5 13C11.5 13 14 8 19 6.5C19 6.5 24 5.5 27 9.5C27 9.5 28.5 11.5 28.5 13.5Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 19.5C19 19.5 17.5 23 15 25C15 25 12.5 27.5 9 29"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 15C13 15 10 13 6 12C6 12 8.5 18 11.5 22"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="15" r="1.5" fill="currentColor" />
      </svg>
      
      {!iconOnly && (
        <span className="text-2xl font-bold tracking-tight text-foreground lowercase">
          brydence
        </span>
      )}
    </div>
  )
}
