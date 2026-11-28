"use client";

import { useEffect, useState } from "react";
import { Search, Wifi, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OrderPanel } from "@/components/layout/order-panel";
import { ItemDetailModal } from "@/components/shared/item-detail-modal";
import { SplitBillModal } from "@/components/order/SplitBillModal";
import { SplitPaymentScreen } from "@/components/order/SplitPaymentScreen";
import { MergeBillModal } from "@/components/order/MergeBillModal";
import { tables } from "@/lib/mock-data";
import { CATEGORIES, RESTAURANT_NAME } from "@/lib/constants";
import { MenuCategory, OrderItem, MenuItem, SplitPerson } from "@/lib/types";
import { formatCurrency, generateOrderNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { useMenuItems } from "@/lib/useMenuItems";

export default function HomePage() {
  const { menuItems, isLoading } = useMenuItems();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState<string | undefined>();
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timeout = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  // Split Bill states
  const [showSplitBillModal, setShowSplitBillModal] = useState(false);
  const [showSplitPaymentScreen, setShowSplitPaymentScreen] = useState(false);
  const [splitData, setSplitData] = useState<{
    splits: SplitPerson[];
    mode: "amount" | "item";
  } | null>(null);

  // Merge Bill states
  const [showMergeBillModal, setShowMergeBillModal] = useState(false);

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && item.available;
  });

  const handleItemClick = (menuItem: MenuItem) => {
    setSelectedMenuItem(menuItem);
    setIsModalOpen(true);
  };

  const handleAddFromModal = (
    menuItem: MenuItem,
    quantity: number,
    notes?: string,
    discount?: number
  ) => {
    const existingItem = orderItems.find(
      (item) => item.menuItemId === menuItem.id && item.notes === notes
    );

    if (existingItem) {
      setOrderItems(
        orderItems.map((item) =>
          item.menuItemId === menuItem.id && item.notes === notes
            ? { ...item, quantity: item.quantity + quantity, discount: (item.discount || 0) + (discount || 0) }
            : item
        )
      );
    } else {
      const newItem: OrderItem = {
        id: `oi-${Date.now()}`,
        menuItemId: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: quantity,
        discount: discount || 0,
        notes: notes,
      };
      setOrderItems([...orderItems, newItem]);
    }
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) return;
    setOrderItems(
      orderItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const handleUpdateDiscount = (itemId: string, discount: number) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === itemId ? { ...item, discount } : item
      )
    );
  };

  const handleUpdateNotes = (itemId: string, notes?: string) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === itemId ? { ...item, notes } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setOrderItems(orderItems.filter((item) => item.id !== itemId));
  };

  // Calculate totals
  const subtotal = orderItems.reduce(
    (sum, item) => Math.round(sum + item.price * item.quantity - item.discount),
    0
  );
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  const handleProceed = () => {
    if (orderItems.length === 0) return;
    // Navigate to payment or create order
    setToastMessage("Proceeding to payment...");
  };

  const handleHoldOrder = () => {
    if (orderItems.length === 0) return;
    setToastMessage("Order held successfully!");
    setOrderItems([]);
  };

  const handleSelectTable = (tableId: string) => {
    setSelectedTable(tableId);
    setIsTableModalOpen(false);
  };

  // Split Bill handlers
  const handleSplitBill = () => {
    setShowSplitBillModal(true);
  };

  const handleProceedToSplitPayment = (splits: SplitPerson[], mode: "amount" | "item") => {
    setSplitData({ splits, mode });
    setShowSplitBillModal(false);
    setShowSplitPaymentScreen(true);
  };

  const handleCompleteSplitPayment = (completedSplits: SplitPerson[]) => {
    // In real app: save order with split bill data
    setToastMessage("Split payment completed!");
    console.log("Completed splits:", completedSplits);
    setShowSplitPaymentScreen(false);
    setSplitData(null);
    setOrderItems([]);
  };

  const handleBackToSplitBill = () => {
    setShowSplitPaymentScreen(false);
    setShowSplitBillModal(true);
  };

  // Merge Bill handlers
  const handleMergeBill = () => {
    setShowMergeBillModal(true);
  };

  const handleConfirmMerge = (targetOrderId: string) => {
    // In real app: merge orders in backend
    setToastMessage(`Merging with order ${targetOrderId}`);
    setShowMergeBillModal(false);
  };

  const availableTables = tables.filter(t => t.status === "available");
  const selectedTableData = tables.find(t => t.id === selectedTable);

  // Mock current order for merge
  const currentOrder = {
    id: "current-order",
    orderNumber: generateOrderNumber(),
    tableName: selectedTableData?.name,
    customerName,
    items: orderItems,
    total: subtotal + tax,
  };

  // Mock available orders for merge (empty for now)
  const availableOrders: any[] = [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-400">Loading menu...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background xl:flex-row">
      {/* Main Content */}
      <div className="mr-0 min-w-0 flex-1 bg-background xl:mr-[480px]">
        {/* Top Bar */}
        <div className="border-b border-[#e7e1d8] bg-white px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                Restaurant POS
              </p>
              <h1 className="mt-0.5 text-lg font-semibold tracking-tight text-gray-900">
                {RESTAURANT_NAME}
              </h1>
            </div>
            
            <div className="mx-0 w-full max-w-none flex-1 lg:mx-8 lg:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <div className="hidden items-center gap-2 text-xs font-medium text-success sm:flex">
                <Wifi className="h-4 w-4" />
                Online
              </div>
              <Button 
                size="lg"
                onClick={() => setIsTableModalOpen(true)}
                className="shadow-sm shadow-primary/15"
              >
                {selectedTableData ? selectedTableData.name : "Pilih Meja"}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="border-b border-[#e7e1d8] bg-white px-4 py-3 sm:px-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-xl px-5 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                  selectedCategory === category
                    ? "bg-secondary text-white"
                    : "bg-[#f5f2ec] text-gray-600 hover:bg-[#ebe6dc] hover:text-gray-900"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                className="group overflow-hidden rounded-2xl border border-[#e7e1d8] bg-white text-left shadow-[0_8px_24px_-22px_rgba(35,42,37,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d7cfc2] hover:shadow-[0_18px_32px_-24px_rgba(35,42,37,0.45)]"
              >
                {/* Image */}
                <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div
                      className={cn(
                        "w-full h-full bg-gradient-to-br flex items-center justify-center",
                        item.gradient || "from-gray-300 to-gray-400"
                      )}
                    >
                      <span className="text-white text-5xl font-bold opacity-20">
                        {item.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
                </div>

                {/* Item Info */}
                <div className="p-4">
                  <h3 className="mb-1 min-h-[2.5rem] line-clamp-2 text-sm font-semibold tracking-tight text-gray-800 transition-colors group-hover:text-primary">
                    {item.name}
                  </h3>
                  <p className="text-base font-semibold text-primary">
                    {formatCurrency(item.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#d9d3ca] bg-white/70 py-16 text-center text-gray-500">
              <p className="font-medium">Menu tidak ditemukan</p>
              <p className="mt-1 text-sm text-gray-400">Coba kata kunci atau kategori lain.</p>
            </div>
          )}
        </div>
      </div>

      {/* Order Panel */}
      <OrderPanel
        items={orderItems}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateDiscount={handleUpdateDiscount}
        onUpdateNotes={handleUpdateNotes}
        onRemoveItem={handleRemoveItem}
        onAddCustomer={() => setToastMessage("Add customer modal")}
        onProceed={handleProceed}
        onHoldOrder={handleHoldOrder}
        onSplitBill={handleSplitBill}
        onMergeBill={handleMergeBill}
        customerName={customerName}
        menuItems={menuItems}
      />

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedMenuItem}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToOrder={handleAddFromModal}
      />

      {/* Split Bill Modal */}
      <SplitBillModal
        isOpen={showSplitBillModal}
        onClose={() => setShowSplitBillModal(false)}
        orderItems={orderItems}
        subtotal={subtotal}
        tax={tax}
        total={total}
        onProceedToPayment={handleProceedToSplitPayment}
      />

      {/* Split Payment Screen */}
      {splitData && (
        <SplitPaymentScreen
          isOpen={showSplitPaymentScreen}
          onClose={() => setShowSplitPaymentScreen(false)}
          onBack={handleBackToSplitBill}
          splits={splitData.splits}
          orderNumber={currentOrder.orderNumber}
          onComplete={handleCompleteSplitPayment}
        />
      )}

      {/* Merge Bill Modal */}
      <MergeBillModal
        isOpen={showMergeBillModal}
        onClose={() => setShowMergeBillModal(false)}
        currentOrder={currentOrder}
        availableOrders={availableOrders}
        onMerge={handleConfirmMerge}
      />

      {/* Table Selection Modal */}
      {isTableModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm">
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#eee9e2] p-5 sm:p-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Dine in</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-gray-900">Pilih Meja</h2>
              </div>
              <button
                onClick={() => setIsTableModalOpen(false)}
                className="rounded-xl p-2 text-gray-500 transition hover:bg-[#f4f2ed] hover:text-gray-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Table Grid */}
            <div className="overflow-y-auto p-5 sm:p-6">
              {availableTables.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <p>Tidak ada meja tersedia</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                  {availableTables.map((table) => (
                    <button
                      key={table.id}
                      onClick={() => handleSelectTable(table.id)}
                      className={cn(
                        "rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-5",
                        selectedTable === table.id
                          ? "border-primary bg-[#f8eee8]"
                          : "border-[#e8e2d9] bg-[#fcfbf9] hover:border-[#d5c7b8]"
                      )}
                    >
                      <div>
                        <div className="mb-1 text-2xl font-semibold tracking-tight text-gray-900">
                          {table.name}
                        </div>
                        <div className="mb-3 text-xs text-gray-500">
                          {table.capacity} kursi
                        </div>
                        <div className="text-[11px] font-medium text-primary">
                          {table.section}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {toastMessage && (
                <div
                  role="status"
                  className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-2xl border border-white/10 bg-secondary px-5 py-3 text-sm font-medium text-white shadow-xl"
                >
                  {toastMessage}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

