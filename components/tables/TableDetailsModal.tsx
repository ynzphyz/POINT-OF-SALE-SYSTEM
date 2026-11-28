"use client";

import { Table } from "@/lib/types";
import { X, Clock, Users, ShoppingBag, Receipt, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface TableDetailsModalProps {
  table: Table;
  onClose: () => void;
}

export function TableDetailsModal({ table, onClose }: TableDetailsModalProps) {
  // Mock order data - in real app, fetch from orders by activeOrderId
  const mockOrder = {
    id: table.activeOrderId || "",
    orderNumber: "ORD-002",
    itemsCount: 3,
    total: 125000,
    timeSince: "45m",
  };

  const getTimeSince = (date: Date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 60) return `${minutes} menit`;
    const hours = Math.floor(minutes / 60);
    return `${hours} jam ${minutes % 60} menit`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#eee9e2] p-5 sm:p-6">
          <div>
            <h2 className="text-2xl font-bold">Meja {table.name}</h2>
            <p className="text-gray-600 text-sm">{table.section}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Customer Info */}
          <div className="rounded-2xl border border-[#eee9e2] bg-[#faf9f6] p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">{table.customerName}</p>
                <p className="text-sm text-gray-600">Kapasitas: {table.capacity} orang</p>
              </div>
            </div>
            {table.seatedAt && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Duduk sejak {getTimeSince(table.seatedAt)} yang lalu</span>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="rounded-2xl border border-[#e1e6e2] bg-[#f3f6f3] p-4">
            <div className="flex items-center gap-2 mb-3">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-blue-900">Order #{mockOrder.orderNumber}</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Jumlah Item</span>
                <span className="font-medium">{mockOrder.itemsCount} item</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total</span>
                <span className="font-bold text-primary">{formatCurrency(mockOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 border-t border-[#eee9e2] bg-[#faf9f6] p-5 sm:p-6">
          <Button className="w-full" size="lg">
            <Receipt className="w-4 h-4 mr-2" />
            Lihat Order Detail
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Tambah Item
            </Button>
            <Button variant="outline" className="w-full">
              <ArrowRightLeft className="w-4 h-4 mr-2" />
              Pindah Meja
            </Button>
          </div>
          <Button variant="outline" className="w-full text-primary border-primary hover:bg-primary/10">
            <Receipt className="w-4 h-4 mr-2" />
            Cetak Bill
          </Button>
        </div>
      </div>
    </div>
  );
}
