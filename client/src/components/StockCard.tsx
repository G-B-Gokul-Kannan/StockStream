import { Card } from "@/components/ui/card";
import { PriceDisplay } from "./PriceDisplay";
import { Sparkline } from "./Sparkline";

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  chartData: number[];
}

interface StockCardProps {
  stock: Stock;
  index?: number;
}

export function StockCard({ stock, index = 0 }: StockCardProps) {
  const isPositive = stock.change >= 0;

  return (
    <Card 
      className="p-6 hover-elevate transition-all duration-200 hover:shadow-md animate-slide-up border-card-border"
      style={{ animationDelay: `${index * 50}ms` }}
      data-testid={`card-stock-${stock.symbol}`}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold tracking-tight" data-testid={`text-symbol-${stock.symbol}`}>
              {stock.symbol}
            </h3>
            <p className="text-sm text-muted-foreground truncate" data-testid={`text-name-${stock.symbol}`}>
              {stock.name}
            </p>
          </div>
          <div className="text-right">
            <PriceDisplay 
              price={stock.price}
              change={stock.change}
              changePercent={stock.changePercent}
            />
          </div>
        </div>

        <div className="flex justify-center">
          <Sparkline 
            data={stock.chartData}
            width={240}
            height={60}
            isPositive={isPositive}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 border-t">
          <div>
            <div className="text-xs text-muted-foreground">Volume</div>
            <div className="text-sm font-medium tabular-nums" data-testid={`text-volume-${stock.symbol}`}>
              {stock.volume}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Market Cap</div>
            <div className="text-sm font-medium tabular-nums" data-testid={`text-marketcap-${stock.symbol}`}>
              {stock.marketCap}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
