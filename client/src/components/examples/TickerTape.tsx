import { TickerTape } from "../TickerTape";

export default function TickerTapeExample() {
  const items = [
    { symbol: "AAPL", price: 178.45, change: 2.35, changePercent: 1.33 },
    { symbol: "GOOGL", price: 142.65, change: -1.20, changePercent: -0.83 },
    { symbol: "MSFT", price: 378.91, change: 5.42, changePercent: 1.45 },
    { symbol: "TSLA", price: 245.32, change: -3.15, changePercent: -1.27 },
    { symbol: "AMZN", price: 156.78, change: 1.89, changePercent: 1.22 }
  ];

  return (
    <div className="bg-background">
      <TickerTape items={items} />
    </div>
  );
}
