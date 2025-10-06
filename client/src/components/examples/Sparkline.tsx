import { Sparkline } from "../Sparkline";

export default function SparklineExample() {
  const positiveData = [100, 105, 103, 108, 112, 110, 115, 118, 120, 122];
  const negativeData = [100, 98, 96, 94, 92, 93, 90, 88, 85, 83];

  return (
    <div className="p-8 bg-background space-y-8">
      <div>
        <h3 className="text-sm font-medium mb-2">Positive Trend</h3>
        <Sparkline data={positiveData} width={240} height={60} isPositive={true} />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Negative Trend</h3>
        <Sparkline data={negativeData} width={240} height={60} isPositive={false} />
      </div>
    </div>
  );
}
