"use client";

import { useState } from "react";
import { X, Check, CreditCard, Smartphone, Banknote, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SplitPerson, PaymentMethod } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface SplitPaymentScreenProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  splits: SplitPerson[];
  orderNumber: string;
  onComplete: (completedSplits: SplitPerson[]) => void;
}

export function SplitPaymentScreen({
  isOpen,
  onClose,
  onBack,
  splits: initialSplits,
  orderNumber,
  onComplete,
}: SplitPaymentScreenProps) {
  const [splits, setSplits] = useState<SplitPerson[]>(initialSplits);

  if (!isOpen) return null;

  const paidCount = splits.filter((s) => s.isPaid).length;
  const totalCount = splits.length;
  const allPaid = paidCount === totalCount;
  const progressPercentage = (paidCount / totalCount) * 100;

  const handlePaymentMethodChange = (personId: string, method: PaymentMethod) => {
    setSplits(
      splits.map((split) =>
        split.id === personId ? { ...split, paymentMethod: method } : split
      )
    );
  };

  const handleProcessPayment = (personId: string) => {
    setSplits(
      splits.map((split) =>
        split.id === personId
          ? { ...split, isPaid: true, paidAt: new Date() }
          : split
      )
    );
  };

  const handleComplete = () => {
    onComplete(splits);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      // Don't allow closing by clicking backdrop during payment
    }
  };

  const paymentMethods: { value: PaymentMethod; label: string; icon: any }[] = [
    { value: "cash", label: "Cash", icon: Banknote },
    { value: "qris", label: "QRIS", icon: Smartphone },
    { value: "debit", label: "Debit", icon: CreditCard },
    { value: "transfer", label: "Transfer", icon: Building2 },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)] animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-[#eee9e2] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Split Payment</h2>
              <p className="mt-1 text-sm text-gray-500">Order {orderNumber}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onBack}
                className="h-10 rounded-xl bg-[#f5f2ec] px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-[#ebe6dc]"
              >
                Kembali
              </button>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f2ec] text-gray-500 transition-colors hover:bg-[#ebe6dc] hover:text-gray-900"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Progress Pembayaran
              </span>
              <span className="text-sm font-semibold text-primary">
                {paidCount} dari {totalCount} sudah bayar
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eee9e2]">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Payment Cards */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {splits.map((split, index) => (
              <div
                key={split.id}
                className={`rounded-2xl border p-4 transition-all sm:p-5 ${
                  split.isPaid
                    ? "border-emerald-200 bg-emerald-50/70"
                    : "border-[#e9e4dc] bg-white hover:border-[#d3c8b9]"
                }`}
              >
                {/* Person Label & Amount */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">
                      {split.label}
                    </h3>
                    {split.items && split.items.length > 0 && (
                      <p className="text-xs text-gray-500 mt-1">
                        {split.items.length} item
                        {split.items.length > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {formatCurrency(split.amount)}
                    </p>
                  </div>
                </div>

                {/* Payment Method Selector */}
                {!split.isPaid && (
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-gray-700 mb-2">
                      Metode Pembayaran
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {paymentMethods.map((method) => {
                        const Icon = method.icon;
                        const isSelected = split.paymentMethod === method.value;
                        return (
                          <button
                            key={method.value}
                            onClick={() =>
                              handlePaymentMethodChange(split.id, method.value)
                            }
                            className={`flex items-center justify-center gap-2 h-10 rounded-lg border-2 text-sm font-medium transition-all ${
                              isSelected
                                ? "border-primary bg-primary text-white"
                                : "border-[#e4dfd6] bg-white text-gray-600 hover:border-[#d3c8b9]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            {method.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Status Badge */}
                <div className="mb-4">
                  {split.isPaid ? (
                    <div className="flex items-center gap-2 px-3 h-10 bg-green-100 text-green-700 rounded-lg">
                      <Check className="w-5 h-5" />
                      <span className="font-semibold text-sm">Sudah Bayar</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-3 h-10 bg-red-100 text-red-700 rounded-lg">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="font-semibold text-sm">Belum Bayar</span>
                    </div>
                  )}
                </div>

                {/* Process Payment Button */}
                {!split.isPaid && (
                  <Button
                    onClick={() => handleProcessPayment(split.id)}
                    disabled={!split.paymentMethod}
                    className="w-full h-12 font-semibold"
                  >
                    Proses Bayar
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#eee9e2] bg-[#faf9f6] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-600">Total Keseluruhan</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(splits.reduce((sum, s) => sum + s.amount, 0))}
              </p>
            </div>
            <Button
              onClick={handleComplete}
              disabled={!allPaid}
              className="px-8 h-12 text-base font-semibold shadow-lg"
            >
              Selesai
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
