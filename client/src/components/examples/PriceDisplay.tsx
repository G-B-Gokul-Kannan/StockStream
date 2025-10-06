import { PriceDisplay } from "../PriceDisplay";

export default function PriceDisplayExample() {
  return (
    <div className="p-8 bg-background space-y-8">
      <div>
        <h3 className="text-sm font-medium mb-4">Positive Change</h3>
        <PriceDisplay 
          price={152.34}
          change={3.45}
          changePercent={2.32}
        />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-4">Negative Change</h3>
        <PriceDisplay 
          price={89.67}
          change={-1.23}
          changePercent={-1.35}
        />
      </div>
    </div>
  );
}
