import { ArrowDown, ArrowUp } from "lucide-react";

export interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

interface TickerTapeProps {
  items: TickerItem[];
}

export function TickerTape({ items }: TickerTapeProps) {
  const doubledItems = [...items, ...items];

  return (
    <div 
      className="border-y border-border bg-card overflow-hidden h-14"
      data-testid="ticker-tape"
    >
      <div className="flex items-center h-full">
        <div className="flex animate-ticker-scroll hover:[animation-play-state:paused]">
          {doubledItems.map((item, index) => {
            const isPositive = item.change >= 0;
            return (
              <div
                key={`${item.symbol}-${index}`}
                className="flex items-center gap-2 px-6 border-r border-border/50 whitespace-nowrap"
                data-testid={`ticker-item-${item.symbol}-${index}`}
              >
                <span className="font-bold text-sm">{item.symbol}</span>
                <span className="font-mono text-sm tabular-nums">
                  ${item.price.toFixed(2)}
                </span>
                <span 
                  className={`flex items-center gap-1 text-xs font-mono tabular-nums ${
                    isPositive ? 'text-gain' : 'text-loss'
                  }`}
                >
                  {isPositive ? (
                    <ArrowUp className="h-3 w-3" />
                  ) : (
                    <ArrowDown className="h-3 w-3" />
                  )}
                  {isPositive ? '+' : ''}{item.changePercent.toFixed(2)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
