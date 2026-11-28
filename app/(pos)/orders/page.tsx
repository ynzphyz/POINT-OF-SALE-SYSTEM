"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { orders } from "@/lib/mock-data";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusFilters: (OrderStatus | "all")[] = [
  "all",
  "in_progress",
  "ready_to_serve",
  "waiting_payment",
  "completed",
];

const statusLabels: Record<OrderStatus | "all", string> = {
  all: "Semua",
  in_progress: "Diproses",
  ready_to_serve: "Siap disajikan",
  waiting_payment: "Menunggu pembayaran",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export default function OrdersPage() {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      selectedStatus === "all" || order.status === selectedStatus;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-full p-5 sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Service activity
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          Orders
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Pantau pesanan dan status layanan
        </p>
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#e9e4dc] bg-white p-3 shadow-sm shadow-black/[0.02] xl:flex-row xl:items-center">
        <div className="flex flex-wrap gap-1.5">
          {statusFilters.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                selectedStatus === status
                  ? "bg-secondary text-white"
                  : "text-gray-500 hover:bg-[#f5f2ec] hover:text-gray-900"
              )}
            >
              {statusLabels[status]}
            </button>
          ))}
        </div>

        <div className="ml-auto w-full max-w-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl border border-[#e9e4dc] bg-white p-4 shadow-[0_8px_24px_-22px_rgba(35,42,37,0.35)] transition-shadow hover:shadow-md sm:p-5"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
              {/* Order Info */}
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold tracking-tight text-gray-900 sm:text-lg">
                    {order.orderNumber}
                  </h3>
                  <StatusBadge status={order.type} type="orderType" />
                  <StatusBadge status={order.status} type="order" />
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 sm:text-sm">
                  {order.tableName && <span>{order.tableName}</span>}
                  {order.customerName && <span>{order.customerName}</span>}
                  <span>{formatDateTime(order.createdAt)}</span>
                  <span>Kasir: {order.cashierName}</span>
                </div>
              </div>

              {/* Items Preview */}
              <div className="min-w-0 flex-1 border-t border-[#eee9e2] pt-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-400">
                  {order.items.length} item(s)
                </p>
                <div className="text-sm text-gray-600">
                  {order.items.slice(0, 2).map((item, idx) => (
                    <span key={idx}>
                      {item.quantity}x {item.name}
                      {idx < Math.min(order.items.length, 2) - 1 && ", "}
                    </span>
                  ))}
                  {order.items.length > 2 && ` +${order.items.length - 2} more`}
                </div>
              </div>

              {/* Total & Actions */}
              <div className="flex items-center justify-between border-t border-[#eee9e2] pt-3 lg:block lg:border-0 lg:pt-0 lg:text-right">
                <p className="mb-0 text-xl font-semibold tracking-tight text-primary lg:mb-2 lg:text-2xl">
                  {formatCurrency(order.total)}
                </p>
                <Link
                  href={`/orders/${order.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-[#8f4b2d] hover:underline"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#d9d3ca] bg-white/70 py-16 text-center text-gray-400">
          <p>No orders found</p>
        </div>
      )}
    </div>
  );
}
