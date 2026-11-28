"use client";

import { FloorElement } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FloorElementComponentProps {
  element: FloorElement;
  onClick: () => void;
  isEditMode?: boolean;
  isDragging?: boolean;
  isSelected?: boolean;
  onResizeStart?: (e: React.PointerEvent, handle: string) => void;
  onRotateStart?: (e: React.PointerEvent) => void;
}

export function FloorElementComponent({
  element,
  onClick,
  isEditMode = false,
  isDragging = false,
  isSelected = false,
  onResizeStart,
  onRotateStart,
}: FloorElementComponentProps) {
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
        "absolute select-none",
        isEditMode && "cursor-move",
        isDragging && "opacity-70",
        isSelected && "ring-2 ring-primary ring-offset-2",
        !isDragging && "transition-all duration-200"
      )}
      style={{
        left: `${element.position.x}%`,
        top: `${element.position.y}%`,
        width: `${element.size.width}px`,
        height: `${element.size.height}px`,
        transform: `rotate(${element.rotation}deg)`,
        touchAction: "none",
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none",
        msUserSelect: "none",
        willChange: isDragging ? "transform" : "auto",
      }}
    >
      {/* Element Content */}
      {element.type === "wall" && (
        <div className="w-full h-full bg-gray-700 rounded" />
      )}
      {element.type === "cashier" && (
        <div className="flex h-full w-full items-center justify-center rounded-xl border-2 border-primary/50 bg-[#f8eee8]">
          <span className="text-xs font-semibold text-primary">{element.label}</span>
        </div>
      )}
      {element.type === "plant" && (
        <div className="w-full h-full bg-green-100 border-2 border-green-500 rounded-full flex items-center justify-center">
          <span className="text-lg">🌿</span>
        </div>
      )}
      {element.type === "door" && (
        <div className="w-full h-full bg-amber-100 border-2 border-amber-500 rounded flex items-center justify-center">
          <span className="text-xs font-semibold text-amber-700">🚪</span>
        </div>
      )}
      {element.type === "label" && (
        <div className="w-full h-full flex items-center justify-center bg-transparent">
          <span className="text-sm font-semibold text-gray-600">{element.label}</span>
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
