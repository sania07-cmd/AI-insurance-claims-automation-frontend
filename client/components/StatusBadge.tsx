import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "Processing" | "Pending Human Review" | "Approved" | "Rejected";
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    Processing: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      label: "Processing",
    },
    "Pending Human Review": {
      bg: "bg-amber-100",
      text: "text-amber-700",
      label: "Pending Review",
    },
    Approved: {
      bg: "bg-green-100",
      text: "text-green-700",
      label: "Approved",
    },
    Rejected: {
      bg: "bg-red-100",
      text: "text-red-700",
      label: "Rejected",
    },
  };

  const config = statusConfig[status];

  return (
    <span className={cn("px-3 py-1 rounded-full text-sm font-medium", config.bg, config.text, className)}>
      {config.label}
    </span>
  );
}
