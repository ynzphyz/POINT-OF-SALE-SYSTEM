"use client";

import { Circle, Square, RectangleHorizontal, Store, Minus, Tag, Leaf, Grid3x3, DoorOpen, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditToolbarProps {
  onAddTable: (shape: "circle" | "rectangle" | "square") => void;
  onAddElement: (type: "cashier" | "wall" | "plant" | "label" | "door") => void;
  snapToGrid?: boolean;
  onToggleSnap?: () => void;
  onOpenSettings?: () => void;
}

export function EditToolbar({ onAddTable, onAddElement, snapToGrid = false, onToggleSnap, onOpenSettings }: EditToolbarProps) {
  return (
    <div className="fixed right-6 top-1/2 z-40 -translate-y-1/2 space-y-2 rounded-2xl border border-[#e7e1d8] bg-white/95 p-3 shadow-[0_18px_48px_-30px_rgba(27,44,36,0.6)] backdrop-blur">
      {/* Settings Button */}
      {onOpenSettings && (
        <>
          <button
            onClick={onOpenSettings}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] bg-white text-gray-600 transition-colors hover:border-primary hover:bg-[#f8eee8] hover:text-primary"
            title="Pengaturan"
          >
            <Settings className="w-6 h-6" />
          </button>
          <div className="border-t border-gray-200 my-2" />
        </>
      )}

      {/* Snap to Grid Toggle */}
      {onToggleSnap && (
        <>
          <button
            onClick={onToggleSnap}
            className={cn(
              "w-12 h-12 flex items-center justify-center rounded-lg transition-colors border-2",
              snapToGrid
                ? "border-primary bg-primary text-white"
                : "border-[#e7e1d8] bg-white text-gray-600 hover:bg-[#f5f2ec]"
            )}
            title="Snap to Grid"
          >
            <Grid3x3 className="w-6 h-6" />
          </button>
          <div className="border-t border-gray-200 my-2" />
        </>
      )}

      <div className="text-xs font-semibold text-gray-600 mb-3 px-2">Tambah Meja</div>
      
      {/* Add Circle Table */}
      <button
        onClick={() => onAddTable("circle")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-primary hover:bg-[#f8eee8] hover:text-primary"
        title="Tambah Meja Bulat"
      >
        <Circle className="w-6 h-6" />
      </button>

      {/* Add Rectangle Table */}
      <button
        onClick={() => onAddTable("rectangle")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-primary hover:bg-[#f8eee8] hover:text-primary"
        title="Tambah Meja Persegi Panjang"
      >
        <RectangleHorizontal className="w-6 h-6" />
      </button>

      {/* Add Square Table */}
      <button
        onClick={() => onAddTable("square")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-primary hover:bg-[#f8eee8] hover:text-primary"
        title="Tambah Meja Kotak"
      >
        <Square className="w-6 h-6" />
      </button>

      <div className="border-t border-gray-200 my-2" />
      
      <div className="text-xs font-semibold text-gray-600 mb-3 px-2">Elemen</div>

      {/* Add Cashier */}
      <button
        onClick={() => onAddElement("cashier")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-primary hover:bg-[#f8eee8] hover:text-primary"
        title="Tambah Kasir"
      >
        <Store className="w-6 h-6" />
      </button>

      {/* Add Wall */}
      <button
        onClick={() => onAddElement("wall")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:bg-[#f5f2ec] hover:text-gray-900"
        title="Tambah Dinding"
      >
        <Minus className="w-6 h-6" />
      </button>

      {/* Add Door */}
      <button
        onClick={() => onAddElement("door")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
        title="Tambah Pintu"
      >
        <DoorOpen className="w-6 h-6" />
      </button>

      {/* Add Plant */}
      <button
        onClick={() => onAddElement("plant")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
        title="Tambah Tanaman"
      >
        <Leaf className="w-6 h-6" />
      </button>

      {/* Add Label */}
      <button
        onClick={() => onAddElement("label")}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d8] transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
        title="Tambah Label"
      >
        <Tag className="w-6 h-6" />
      </button>
    </div>
  );
}
