"use client";

import { Table } from "@/lib/types";
import { Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TableElementProps {
  table: Table;
  onClick: () => void;
  isEditMode?: boolean;
  isDragging?: boolean;
  isSelected?: boolean;
  onResizeStart?: (e: React.PointerEvent, handle: string) => void;
  onRotateStart?: (e: React.PointerEvent) => void;
}

export function TableElement({ 
  table, 
  onClick, 
  isEditMode = false, 
  isDragging = false,
  isSelected = false,
  onResizeStart,
  onRotateStart,
}: TableElementProps) {
  const getStatusColors = () => {
    switch (table.status) {
      case "available":
        return "border-emerald-300 bg-[#f4f8f2] hover:bg-[#edf5ea]";
      case "occupied":
        return "border-rose-300 bg-[#fbf2ef] hover:bg-[#f8e9e4]";
      case "reserved":
        return "border-amber-300 bg-[#fbf7ed] hover:bg-[#f8f0dd]";
      case "cleaning":
        return "border-stone-300 bg-[#f5f3ef] hover:bg-[#eeeae3]";
      default:
        return "border-gray-300 bg-white";
    }
  };

  const getTimeSince = (date: Date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  const handleResizePointerDown = (e: React.PointerEvent, handle: string) => {
    e.stopPropagation();
    if (onResizeStart) {
      onResizeStart(e, handle);
    }
  };

  const handleRotatePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (onRotateStart) {
      onRotateStart(e);
    }
  };

  return (
    <div
      className={cn(
        "absolute cursor-pointer border-2 shadow-md flex flex-col items-center justify-center p-2 select-none overflow-hidden",
        table.shape === "circle" ? "rounded-full" : "rounded-xl",
        getStatusColors(),
        isEditMode && "cursor-move hover:scale-105",
        isDragging && "border-primary border-4 shadow-2xl",
        isSelected && "ring-2 ring-primary ring-offset-2",
        !isDragging && "transition-all duration-200"
      )}
      style={{
        left: `${table.position.x}%`,
        top: `${table.position.y}%`,
        width: `${table.size.width}px`,
        height: `${table.size.height}px`,
        transform: `rotate(${table.rotation}deg)`,
        touchAction: "none",
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none",
        msUserSelect: "none",
        willChange: isDragging ? "transform" : "auto",
      }}
    >
      {/* Table Name */}
      <div className="text-base font-bold text-gray-800 truncate max-w-full px-1 mb-0.5">{table.name}</div>

      {/* Capacity */}
      <div className="flex items-center gap-1 text-xs text-gray-600 mb-0.5">
        <Users className="w-3 h-3 flex-shrink-0" />
        <span>{table.capacity}</span>
      </div>

      {/* Occupied Info */}
      {table.status === "occupied" && table.customerName && table.seatedAt && (
        <div className="text-center w-full px-1 space-y-0.5">
          <div className="text-xs font-medium text-gray-700 truncate">
            {table.customerName}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 justify-center">
            <Clock className="w-3 h-3 flex-shrink-0" />
            <span className="whitespace-nowrap">{getTimeSince(table.seatedAt)}</span>
          </div>
        </div>
      )}

      {/* Reserved Info */}
      {table.status === "reserved" && table.customerName && (
        <div className="text-center w-full px-1 space-y-0.5">
          <div className="text-xs font-medium text-gray-700 truncate">
            {table.customerName}
          </div>
          <div className="text-xs text-gray-500">Reserved</div>
        </div>
      )}

      {/* Resize & Rotation Handles (only when selected in edit mode) */}
      {isEditMode && isSelected && (
        <>
          {/* Rotation Handle */}
          <div
            onPointerDown={handleRotatePointerDown}
            className="rotate-handle absolute -top-8 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-primary shadow-lg cursor-grab hover:bg-primary/90"
            style={{ touchAction: "none" }}
          >
            <div className="absolute bottom-6 h-4 w-1 bg-primary" />
            <span className="text-white text-xs">↻</span>
          </div>

          {/* Corner Resize Handles */}
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "nw")}
            className="resize-handle absolute -top-1 -left-1 z-10 h-3 w-3 cursor-nw-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "ne")}
            className="resize-handle absolute -top-1 -right-1 z-10 h-3 w-3 cursor-ne-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "sw")}
            className="resize-handle absolute -bottom-1 -left-1 z-10 h-3 w-3 cursor-sw-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "se")}
            className="resize-handle absolute -bottom-1 -right-1 z-10 h-3 w-3 cursor-se-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />

          {/* Side Resize Handles */}
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "n")}
            className="resize-handle absolute -top-1 left-1/2 z-10 h-3 w-3 -translate-x-1/2 cursor-n-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "s")}
            className="resize-handle absolute -bottom-1 left-1/2 z-10 h-3 w-3 -translate-x-1/2 cursor-s-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "w")}
            className="resize-handle absolute top-1/2 -left-1 z-10 h-3 w-3 -translate-y-1/2 cursor-w-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown(e, "e")}
            className="resize-handle absolute top-1/2 -right-1 z-10 h-3 w-3 -translate-y-1/2 cursor-e-resize rounded-full border-2 border-primary bg-white"
            style={{ touchAction: "none" }}
          />
        </>
      )}
    </div>
  );
}
