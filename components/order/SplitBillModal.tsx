"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { OrderItem, SplitPerson } from "@/lib/types";
import { SplitByAmountTab } from "./SplitByAmountTab";
import { SplitByItemTab } from "./SplitByItemTab";

interface SplitBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderItems: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  onProceedToPayment: (splits: SplitPerson[], mode: "amount" | "item") => void;
}

export function SplitBillModal({
  isOpen,
  onClose,
  orderItems,
  subtotal,
  tax,
  total,
  onProceedToPayment,
}: SplitBillModalProps) {
  const [activeTab, setActiveTab] = useState<"amount" | "item">("amount");

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)] animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#eee9e2] p-5 sm:p-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Pembayaran</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">Split Bill</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f2ec] text-gray-500 transition-colors hover:bg-[#ebe6dc] hover:text-gray-900"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#eee9e2] px-5 sm:px-6">
          <button
            onClick={() => setActiveTab("amount")}
            className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
              activeTab === "amount"
                ? "text-primary"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Bagi Rata
            {activeTab === "amount" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("item")}
            className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
              activeTab === "item"
                ? "text-primary"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Bagi per Item
            {activeTab === "item" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "amount" ? (
            <SplitByAmountTab
              total={total}
              onProceed={(splits: SplitPerson[]) => onProceedToPayment(splits, "amount")}
            />
          ) : (
            <SplitByItemTab
              orderItems={orderItems}
              subtotal={subtotal}
              tax={tax}
              total={total}
              onProceed={(splits: SplitPerson[]) => onProceedToPayment(splits, "item")}
            />
          )}
        </div>
      </div>
    </div>
  );
}
