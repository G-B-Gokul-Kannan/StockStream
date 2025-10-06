import { useMemo } from "react";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  isPositive: boolean;
}

export function Sparkline({ 
  data, 
  width = 120, 
  height = 40,
  isPositive
}: SparklineProps) {
  const path = useMemo(() => {
    if (data.length < 2) return "";

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    });

    return `M ${points.join(" L ")}`;
  }, [data, width, height]);

  const gradientId = useMemo(() => `gradient-${Math.random().toString(36).substr(2, 9)}`, []);

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop 
            offset="0%" 
            stopColor={isPositive ? "hsl(var(--chart-2))" : "hsl(var(--chart-3))"} 
            stopOpacity="0.3" 
          />
          <stop 
            offset="100%" 
            stopColor={isPositive ? "hsl(var(--chart-2))" : "hsl(var(--chart-3))"} 
            stopOpacity="0" 
          />
        </linearGradient>
      </defs>
      <path
        d={`${path} L ${width},${height} L 0,${height} Z`}
        fill={`url(#${gradientId})`}
        className="transition-all duration-300"
      />
      <path
        d={path}
        fill="none"
        stroke={isPositive ? "hsl(var(--chart-2))" : "hsl(var(--chart-3))"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-300"
      />
    </svg>
  );
}
