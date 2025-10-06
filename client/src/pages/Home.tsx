import { useState, useEffect } from "react";
import { TickerTape, type TickerItem } from "@/components/TickerTape";
import { StockCard, type Stock } from "@/components/StockCard";
import { SearchBar } from "@/components/SearchBar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TrendingUp } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const tickerItems: TickerItem[] = [
    { symbol: "AAPL", price: 178.45, change: 2.35, changePercent: 1.33 },
    { symbol: "GOOGL", price: 142.65, change: -1.20, changePercent: -0.83 },
    { symbol: "MSFT", price: 378.91, change: 5.42, changePercent: 1.45 },
    { symbol: "TSLA", price: 245.32, change: -3.15, changePercent: -1.27 },
    { symbol: "AMZN", price: 156.78, change: 1.89, changePercent: 1.22 },
    { symbol: "NVDA", price: 495.22, change: 8.65, changePercent: 1.78 },
    { symbol: "META", price: 372.14, change: -2.45, changePercent: -0.65 },
    { symbol: "NFLX", price: 445.87, change: 3.21, changePercent: 0.73 }
  ];

  const allStocks: Stock[] = [
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      price: 178.45,
      change: 2.35,
      changePercent: 1.33,
      volume: "52.3M",
      marketCap: "2.85T",
      chartData: [170, 172, 171, 174, 176, 175, 177, 178, 179, 178.45]
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      price: 142.65,
      change: -1.20,
      changePercent: -0.83,
      volume: "28.1M",
      marketCap: "1.78T",
      chartData: [145, 144, 143, 142, 141, 142, 143, 142.5, 143, 142.65]
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corporation",
      price: 378.91,
      change: 5.42,
      changePercent: 1.45,
      volume: "31.5M",
      marketCap: "2.82T",
      chartData: [368, 370, 372, 374, 376, 375, 377, 378, 379, 378.91]
    },
    {
      symbol: "TSLA",
      name: "Tesla, Inc.",
      price: 245.32,
      change: -3.15,
      changePercent: -1.27,
      volume: "98.7M",
      marketCap: "776B",
      chartData: [250, 249, 248, 247, 246, 245, 244, 245, 246, 245.32]
    },
    {
      symbol: "AMZN",
      name: "Amazon.com Inc.",
      price: 156.78,
      change: 1.89,
      changePercent: 1.22,
      volume: "45.2M",
      marketCap: "1.62T",
      chartData: [152, 153, 154, 155, 156, 155, 156, 157, 157.5, 156.78]
    },
    {
      symbol: "NVDA",
      name: "NVIDIA Corporation",
      price: 495.22,
      change: 8.65,
      changePercent: 1.78,
      volume: "67.8M",
      marketCap: "1.22T",
      chartData: [480, 482, 485, 488, 490, 492, 493, 494, 496, 495.22]
    },
    {
      symbol: "META",
      name: "Meta Platforms Inc.",
      price: 372.14,
      change: -2.45,
      changePercent: -0.65,
      volume: "22.4M",
      marketCap: "945B",
      chartData: [378, 377, 376, 375, 374, 373, 372, 373, 373.5, 372.14]
    },
    {
      symbol: "NFLX",
      name: "Netflix Inc.",
      price: 445.87,
      change: 3.21,
      changePercent: 0.73,
      volume: "12.6M",
      marketCap: "193B",
      chartData: [440, 441, 442, 443, 444, 443, 444, 445, 446, 445.87]
    }
  ];

  const filteredStocks = allStocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b backdrop-blur-md bg-background/90 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold tracking-tight" data-testid="text-logo">
                StockTicker
              </h1>
            </div>
            
            <div className="flex-1 max-w-md mx-4">
              <SearchBar onSearch={setSearchQuery} />
            </div>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <TickerTape items={tickerItems} />

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight mb-2" data-testid="text-heading">
            Market Overview
          </h2>
          <p className="text-muted-foreground">
            Real-time stock prices and market data
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStocks.map((stock, index) => (
            <StockCard 
              key={stock.symbol} 
              stock={stock}
              index={index}
            />
          ))}
        </div>

        {filteredStocks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground" data-testid="text-no-results">
              No stocks found matching "{searchQuery}"
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
