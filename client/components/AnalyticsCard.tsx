import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalyticsCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  className?: string;
  valueClassName?: string;
}

export default function AnalyticsCard({
  title,
  value,
  trend,
  icon,
  className,
  valueClassName,
}: AnalyticsCardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded-xl p-6 shadow-sm",
        className
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
          {title}
        </h3>
        {icon && <div className="text-blue-600">{icon}</div>}
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p
            className={cn(
              "text-3xl font-bold text-gray-900",
              valueClassName
            )}
          >
            {typeof value === "number"
              ? value.toLocaleString()
              : value}
          </p>
          {trend && (
            <div
              className={cn(
                "flex items-center gap-1 mt-2 text-sm font-medium",
                trend.isPositive ? "text-green-600" : "text-red-600"
              )}
            >
              <TrendingUp className="h-4 w-4" />
              {trend.isPositive ? "+" : ""}{trend.value}%
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
