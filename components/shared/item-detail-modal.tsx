"use client";

import { useState, useEffect } from "react";
import { X, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MenuItem } from "@/lib/types";
import { formatCurrency, cn } from "@/lib/utils";
import { formatQuantity } from "@/lib/utils";

interface ItemDetailModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToOrder: (item: MenuItem, quantity: number, notes?: string, discount?: number) => void;
  // Edit mode props
  editMode?: boolean;
  initialQuantity?: number;
  initialNotes?: string;
  initialDiscount?: number;
  onUpdateOrder?: (quantity: number, notes?: string, discount?: number) => void;
}

export function ItemDetailModal({
  item,
  isOpen,
  onClose,
  onAddToOrder,
  editMode = false,
  initialQuantity = 1,
  initialNotes = "",
  initialDiscount = 0,
  onUpdateOrder,
}: ItemDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [discount, setDiscount] = useState(0);

  // Reset form when modal opens with new item
  useEffect(() => {
    if (isOpen && item) {
      if (editMode) {
        // Edit mode: pre-fill with existing values
        setQuantity(initialQuantity);
        setNotes(initialNotes);
        setDiscount(initialDiscount);
      } else {
        // Add mode: reset to defaults
        setQuantity(1); // Always start with 1, regardless of allow_half_portion
        setNotes("");
        setDiscount(0);
      }
    }
  }, [isOpen, item, editMode, initialQuantity, initialNotes, initialDiscount]);

  if (!isOpen || !item) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleQuantityChange = (delta: number) => {
    const step = item.allow_half_portion ? 0.5 : 1;
    const minQty = item.allow_half_portion ? 0.5 : 1;
    const newQty = quantity + delta * step;
    if (newQty >= minQty) {
      setQuantity(newQty);
    }
  };

  const handleAddOne = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddHalfPortion = () => {
    setQuantity((prev) => prev + 0.5);
  };

  const handleAddToOrder = () => {
    if (editMode && onUpdateOrder) {
      onUpdateOrder(quantity, notes || undefined, discount || 0);
    } else {
      onAddToOrder(item, quantity, notes || undefined, discount || 0);
    }
    onClose();
  };

  const subtotal = item.price * quantity - discount;

  // Mock description based on category
  const getDescription = () => {
    const descriptions: Record<string, string> = {
      Lunch: "Delicious noodles prepared with fresh ingredients and authentic spices.",
      Starters: "Perfect appetizer to start your meal, served hot and fresh.",
      Breakfast: "Hearty breakfast dish to energize your morning.",
      Supper: "Traditional Indonesian dish with rich flavors and tender meat.",
      Desserts: "Sweet treat to complete your dining experience.",
      Beverages: "Refreshing drink made with premium ingredients.",
    };
    return descriptions[item.category] || "Delicious dish prepared with care and quality ingredients.";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div className="flex max-h-[90vh] w-full max-w-[900px] flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)] animate-scaleIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/95 shadow-lg backdrop-blur transition-colors hover:bg-[#f5f2ec]"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Content - 2 Column Layout */}
        <div className="flex flex-col md:flex-row overflow-hidden">
          {/* Left Column - Image */}
          <div className="relative h-48 w-full flex-shrink-0 overflow-hidden bg-[#f2efe9] sm:h-56 md:h-auto md:w-1/2">
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className={cn(
                  "w-full h-full bg-gradient-to-br flex items-center justify-center",
                  item.gradient || "from-gray-300 to-gray-400"
                )}
              >
                <span className="text-white text-6xl font-bold opacity-20">
                  {item.name.charAt(0)}
                </span>
              </div>
            )}
          </div>

          {/* Right Column - Details & Form */}
          <div className="flex-1 flex flex-col overflow-y-auto scrollbar-hide">
            <div className="p-6 flex-1">
              {/* Item Info */}
              <div className="mb-5">
                <h2 className="mb-2 pr-8 text-2xl font-semibold tracking-tight text-gray-900">
                  {item.name}
                </h2>
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center rounded-full bg-[#f7eee8] px-3 py-1 text-xs font-semibold text-primary">
                    {item.category}
                  </span>
                  <span className="text-2xl font-bold text-primary">
                    {formatCurrency(item.price)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-gray-500">
                  {getDescription()}
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-4" />

              {/* Quantity Selector */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold text-gray-800">
                    Quantity
                  </label>
                  {item.allow_half_portion && (
                    <span className="text-xs text-primary font-medium">
                      ½ porsi tersedia
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {/* Minus Button */}
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= (item.allow_half_portion ? 0.5 : 1)}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] bg-white text-gray-600 transition-colors hover:bg-[#f5f2ec] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  
                  {/* Quantity Display */}
                  <div className="flex-1 text-center">
                    <span className="text-3xl font-bold text-gray-900">
                      {formatQuantity(quantity)}
                    </span>
                  </div>
                  
                  {/* Plus Button */}
                  <button
                    onClick={handleAddOne}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/20 transition-colors hover:bg-primary/90"
                  >
                    <Plus className="w-5 h-5" />
                  </button>

                  {/* Half Portion Button - Only show if allow_half_portion is true */}
                  {item.allow_half_portion && (
                    <button
                      onClick={handleAddHalfPortion}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary bg-white text-lg font-semibold text-primary shadow-sm transition-colors hover:bg-[#f8eee8] active:bg-primary active:text-white"
                      title="Tambah ½ porsi"
                    >
                      ½
                    </button>
                  )}
                </div>
              </div>

              {/* Special Notes */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Request (Optional)
                </label>
                <Input
                  type="text"
                  placeholder="e.g. no spicy, extra sauce..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="h-11"
                />
              </div>

              {/* Discount */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Discount (Optional)
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="0"
                    value={discount || ""}
                    onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                    className="h-11"
                    min="0"
                  />
                  <span className="text-gray-600 text-sm font-medium whitespace-nowrap">
                    Rp
                  </span>
                </div>
              </div>

              {/* Price Summary */}
              <div className="mb-4 rounded-2xl border border-[#eee9e2] bg-[#faf9f6] p-4">
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="text-gray-600">
                    {formatCurrency(item.price)} × {formatQuantity(quantity)}
                  </span>
                  <span className="font-semibold">
                    {formatCurrency(Math.round(item.price * quantity))}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between items-center text-sm mb-1">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-semibold text-danger">
                      -{formatCurrency(discount)}
                    </span>
                  </div>
                )}
                <div className="border-t border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">Subtotal</span>
                    <span className="text-xl font-bold text-primary">
                      {formatCurrency(Math.round(subtotal))}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons - Fixed at bottom */}
            <div className="border-t border-[#eee9e2] bg-[#faf9f6] p-5 pt-4 sm:p-6 sm:pt-4">
              <div className="flex gap-3">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1 h-12 text-base font-semibold"
                >
                  Batal
                </Button>
                <Button
                  onClick={handleAddToOrder}
                  className="flex-1 h-12 text-base font-semibold shadow-lg"
                >
                  {editMode ? "Update Item" : "Add to Order"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
