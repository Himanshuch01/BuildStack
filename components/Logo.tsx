export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <div
      className="inline-flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.35,
        background: "var(--grad-brand)",
      }}
    >
      <svg
        width={size * 0.55}
        height={size * 0.55}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top diamond — solid */}
        <path
          d="M12 2L18 8L12 14L6 8L12 2Z"
          fill="white"
          opacity="1"
        />
        {/* Middle diamond — medium opacity */}
        <path
          d="M12 6L18 12L12 18L6 12L12 6Z"
          fill="white"
          opacity="0.55"
        />
        {/* Bottom diamond — low opacity */}
        <path
          d="M12 10L18 16L12 22L6 16L12 10Z"
          fill="white"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}
