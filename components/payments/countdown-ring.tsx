export default function CountdownRing({
  seconds,
  total,
}: {
  seconds: number;
  total: number;
}) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const progress = (seconds / total) * circ;
  const color = seconds > 10 ? "#14b8a6" : seconds > 5 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-14 h-14 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="4"
        />
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={`${progress} ${circ}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s linear, stroke 0.5s" }}
        />
      </svg>
      <span className="text-xs font-bold" style={{ color }}>
        {seconds}s
      </span>
    </div>
  );
}
