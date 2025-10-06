import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface PriceDisplayProps {
  price: number;
  change: number;
  changePercent: number;
  animate?: boolean;
}

export function PriceDisplay({ 
  price, 
  change, 
  changePercent,
  animate = false 
}: PriceDisplayProps) {
  const isPositive = change >= 0;
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (animate) {
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 400);
      return () => clearTimeout(timer);
    }
  }, [price, animate]);

  return (
    <div className="space-y-2">
      <div 
        className={`text-3xl font-mono font-semibold tabular-nums transition-opacity ${flash ? 'animate-price-flash' : ''}`}
        data-testid="text-price"
      >
        ${price.toFixed(2)}
      </div>
      <div className="flex items-center gap-2">
        <Badge 
          variant="outline"
          className={`flex items-center gap-1 font-mono tabular-nums ${
            isPositive 
              ? 'bg-gain/10 text-gain border-gain/20' 
              : 'bg-loss/10 text-loss border-loss/20'
          }`}
          data-testid="badge-change"
        >
          {isPositive ? (
            <ArrowUp className="h-3 w-3" />
          ) : (
            <ArrowDown className="h-3 w-3" />
          )}
          {isPositive ? '+' : ''}{change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
        </Badge>
      </div>
    </div>
  );
}
