"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SplitPerson } from "@/lib/types";
import { formatCurrency, generateSplitPersonId, formatSplitLabel } from "@/lib/utils";

interface SplitByAmountTabProps {
  total: number;
  onProceed: (splits: SplitPerson[]) => void;
}

export function SplitByAmountTab({ total, onProceed }: SplitByAmountTabProps) {
  const [numPeople, setNumPeople] = useState(2);

  const handleIncrement = () => {
    if (numPeople < 10) {
      setNumPeople(numPeople + 1);
    }
  };

  const handleDecrement = () => {
    if (numPeople > 2) {
      setNumPeople(numPeople - 1);
    }
  };

  // Calculate split amounts
  const baseAmount = Math.floor(total / numPeople);
  const remainder = total % numPeople;
  const firstPersonAmount = baseAmount + remainder;

  const handleProceed = () => {
    const splits: SplitPerson[] = [];

    for (let i = 0; i < numPeople; i++) {
      splits.push({
        id: generateSplitPersonId(),
        label: formatSplitLabel(i),
        amount: i === 0 ? firstPersonAmount : baseAmount,
        isPaid: false,
      });
    }

    onProceed(splits);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Total Tagihan */}
      <div className="rounded-2xl border border-[#e7d2c5] bg-[#faf3ee] p-5">
        <p className="text-sm text-gray-600 mb-2">Total Tagihan</p>
        <p className="text-4xl font-bold text-primary">{formatCurrency(total)}</p>
      </div>

      {/* Jumlah Orang */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Jumlah Orang
        </label>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handleDecrement}
            disabled={numPeople <= 2}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#e7e1d8] bg-white text-gray-600 transition-colors hover:bg-[#f5f2ec] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Minus className="w-6 h-6" />
          </button>

          <div className="flex h-12 w-24 items-center justify-center rounded-xl border border-[#e7d2c5] bg-[#faf3ee]">
            <span className="text-2xl font-semibold text-gray-900">{numPeople}</span>
          </div>

          <button
            onClick={handleIncrement}
            disabled={numPeople >= 10}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Live Calculation */}
      <div className="space-y-3 rounded-2xl border border-[#eee9e2] bg-[#faf9f6] p-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Masing-masing membayar:</span>
          <span className="text-2xl font-bold text-gray-900">
            {formatCurrency(baseAmount)}
          </span>
        </div>

        {remainder > 0 && (
          <div className="pt-3 border-t border-gray-200">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">Orang pertama</span> membayar{" "}
                <span className="font-semibold text-primary">
                  {formatCurrency(remainder)}
                </span>{" "}
                lebih (pembulatan)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Breakdown Preview */}
      <div className="rounded-2xl border border-[#e9e4dc] bg-white p-4">
        <p className="text-sm font-semibold text-gray-700 mb-3">Rincian Pembayaran:</p>
        <div className="space-y-2">
          {Array.from({ length: numPeople }).map((_, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
            >
              <span className="text-gray-600">{formatSplitLabel(index)}</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency(index === 0 ? firstPersonAmount : baseAmount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Proceed Button */}
      <Button
        onClick={handleProceed}
        className="h-11 w-full text-sm font-semibold shadow-sm shadow-primary/15"
      >
        Lanjut ke Pembayaran
      </Button>
    </div>
  );
}
