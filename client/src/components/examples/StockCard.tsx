import { StockCard } from "../StockCard";

export default function StockCardExample() {
  const stock = {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 178.45,
    change: 2.35,
    changePercent: 1.33,
    volume: "52.3M",
    marketCap: "2.85T",
    chartData: [170, 172, 171, 174, 176, 175, 177, 178, 179, 178.45]
  };

  return (
    <div className="p-8 bg-background">
      <StockCard stock={stock} />
    </div>
  );
}
