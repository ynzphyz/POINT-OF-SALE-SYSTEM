import { cn } from "@/lib/utils";
import { OrderStatus, OrderType, TableStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: OrderStatus | OrderType | TableStatus | string;
  type?: "order" | "table" | "orderType";
}

export function StatusBadge({ status, type = "order" }: StatusBadgeProps) {
  const getStyles = () => {
    if (type === "order") {
      switch (status as OrderStatus) {
        case "in_progress":
          return "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200";
        case "ready_to_serve":
          return "bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-200";
        case "waiting_payment":
          return "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200";
        case "completed":
          return "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200";
        case "cancelled":
          return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200";
        default:
          return "bg-gray-100 text-gray-700";
      }
    }

    if (type === "table") {
      switch (status as TableStatus) {
        case "available":
          return "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200";
        case "occupied":
          return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200";
        case "reserved":
          return "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200";
        default:
          return "bg-gray-100 text-gray-700";
      }
    }

    if (type === "orderType") {
      switch (status as OrderType) {
        case "dine_in":
          return "bg-slate-100 text-slate-700";
        case "take_away":
          return "bg-orange-50 text-orange-800 ring-1 ring-inset ring-orange-200";
        case "delivery":
          return "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200";
        default:
          return "bg-gray-100 text-gray-700";
      }
    }

    return "bg-gray-100 text-gray-700";
  };

  const getLabel = () => {
    return status
      .toString()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide",
        getStyles()
      )}
    >
      {getLabel()}
    </span>
  );
}
