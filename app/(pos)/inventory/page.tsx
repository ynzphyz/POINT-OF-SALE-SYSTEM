"use client";

import { useState, useEffect } from "react";
import { MenuItem } from "@/lib/types";
import { Search, Plus, Edit2, Trash2, X, Package, CheckCircle2, XCircle, Upload, Image as ImageIcon, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { generateMenuCode } from "@/lib/utils";
import { useMenuItems } from "@/lib/useMenuItems";

export default function InventoryPage() {
  const { menuItems, isLoading, updateMenuItem, addMenuItem, deleteMenuItem } = useMenuItems();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");
  const [showCategoryChangeDialog, setShowCategoryChangeDialog] = useState(false);
  const [pendingCategory, setPendingCategory] = useState("");
  const [originalCategory, setOriginalCategory] = useState("");
  
  // Form state
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    category: "Lunch",
    price: 0,
    cost: 0,
    image: "",
    description: "",
    allow_half_portion: false,
    available: true,
  });

  // Auto-generate code when category changes (for new items only)
  useEffect(() => {
    if (!editingItem && formData.category) {
      try {
        const newCode = generateMenuCode(formData.category, menuItems);
        setFormData(prev => ({ ...prev, code: newCode }));
      } catch (error) {
        if (error instanceof Error) {
          showNotification(error.message, "error");
        }
      }
    }
  }, [formData.category, editingItem, menuItems]);

  const showNotification = (message: string, type: "success" | "error" = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData({ ...formData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const categories = ["Semua", "Starters", "Breakfast", "Lunch", "Supper", "Desserts", "Beverages"];

  // Filter items
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Semua" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Summary stats
  const totalItems = menuItems.length;
  const availableItems = menuItems.filter(item => item.available).length;
  const halfPortionItems = menuItems.filter(item => item.allow_half_portion).length;
  const totalCategories = new Set(menuItems.map(item => item.category)).size;

  const handleAddNew = () => {
    setEditingItem(null);
    setImagePreview("");
    const initialCategory = "Lunch";
    const newCode = generateMenuCode(initialCategory, menuItems);
    setFormData({
      code: newCode,
      name: "",
      category: initialCategory,
      price: 0,
      cost: 0,
      image: "",
      description: "",
      allow_half_portion: false,
      available: true,
    });
    setShowModal(true);
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setImagePreview(item.image || "");
    setOriginalCategory(item.category);
    setFormData({
      code: item.code,
      name: item.name,
      category: item.category,
      price: item.price,
      cost: item.cost,
      image: item.image || "",
      description: item.description || "",
      allow_half_portion: item.allow_half_portion,
      available: item.available,
    });
    setShowModal(true);
  };

  const handleCategoryChange = (newCategory: string) => {
    if (editingItem && newCategory !== originalCategory) {
      // Show confirmation dialog
      setPendingCategory(newCategory);
      setShowCategoryChangeDialog(true);
    } else {
      // For new items, just update
      setFormData({ ...formData, category: newCategory });
    }
  };

  const confirmCategoryChange = () => {
    try {
      const newCode = generateMenuCode(pendingCategory, menuItems);
      setFormData({ ...formData, category: pendingCategory, code: newCode });
      setShowCategoryChangeDialog(false);
      showNotification("Kategori dan kode menu berhasil diubah");
    } catch (error) {
      if (error instanceof Error) {
        showNotification(error.message, "error");
      }
    }
  };

  const cancelCategoryChange = () => {
    setShowCategoryChangeDialog(false);
    setPendingCategory("");
  };

  const handleSave = () => {
    if (!formData.name || !formData.code) {
      showNotification("Nama dan kode menu harus diisi", "error");
      return;
    }

    if (editingItem) {
      // Update existing item
      const updatedItem: MenuItem = {
        ...editingItem,
        code: formData.code,
        name: formData.name,
        category: formData.category,
        price: formData.price,
        cost: formData.cost,
        image: formData.image,
        description: formData.description,
        allow_half_portion: formData.allow_half_portion,
        available: formData.available,
      };
      updateMenuItem(updatedItem);
      showNotification(`Menu "${formData.name}" berhasil diupdate`);
    } else {
      // Add new item
      const newItem: MenuItem = {
        id: `item${Date.now()}`,
        code: formData.code,
        name: formData.name,
        category: formData.category,
        price: formData.price,
        cost: formData.cost,
        image: formData.image,
        description: formData.description,
        available: formData.available,
        allow_half_portion: formData.allow_half_portion,
      };
      addMenuItem(newItem);
      showNotification(`Menu "${formData.name}" berhasil ditambahkan`);
    }
    
    setShowModal(false);
  };

  const handleDelete = (item: MenuItem) => {
    setItemToDelete(item);
  };

  const confirmDelete = () => {
    if (!itemToDelete) return;
    deleteMenuItem(itemToDelete.id);
    showNotification(`Menu "${itemToDelete.name}" berhasil dihapus`);
    setItemToDelete(null);
  };

  return (
    <div className="min-h-full p-5 sm:p-7">
      {isLoading ? (
        <div className="flex items-center justify-center h-96">
          <div className="text-gray-400">Loading menu items...</div>
        </div>
      ) : (
        <>
          {/* Header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Catalog management
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            Master Menu
          </h1>
          <p className="mt-1 text-sm text-gray-500">Kelola menu dan inventori restoran</p>
        </div>
        <Button onClick={handleAddNew} className="shadow-sm shadow-primary/15">
          <Plus className="w-4 h-4 mr-2" />
          Tambah Menu
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-4 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f2ec]">
              <Package className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Menu</p>
              <p className="text-2xl font-bold">{totalItems}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-4 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tersedia</p>
              <p className="text-2xl font-bold">{availableItems}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-4 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7eee8]">
              <span className="text-xl font-bold text-primary">½</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Support ½ Porsi</p>
              <p className="text-2xl font-bold">{halfPortionItems}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-4 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
              <span className="text-lg font-semibold text-slate-600">#</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Kategori</p>
              <p className="text-2xl font-bold">{totalCategories}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-5 rounded-2xl border border-[#e9e4dc] bg-white p-3 shadow-sm shadow-black/[0.02]">
        <div className="flex flex-col gap-3 xl:flex-row">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Cari nama atau kode menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                  selectedCategory === cat
                    ? "bg-secondary text-white"
                    : "text-gray-500 hover:bg-[#f5f2ec] hover:text-gray-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[#e9e4dc] bg-white shadow-sm shadow-black/[0.02] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2efe9]">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon className="w-16 h-16 text-gray-300" />
                </div>
              )}
              
              {/* Badges */}
              <div className="absolute top-2 right-2">
                <span
                  className={`inline-flex rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold shadow-sm ${
                    item.available
                      ? "text-emerald-800"
                      : "text-rose-700"
                  }`}
                >
                  {item.available ? "Tersedia" : "Habis"}
                </span>
              </div>

              {item.allow_half_portion && (
                <div className="absolute top-2 left-2">
                  <span className="inline-flex rounded-lg bg-[#18352d]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                    ½ Porsi
                  </span>
                </div>
              )}

              <div className="absolute bottom-2 left-2">
                <span className="inline-flex rounded-lg bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="mb-1 text-[11px] font-medium tracking-wide text-gray-400">{item.code}</p>
              <h3 className="mb-3 min-h-[2.5rem] line-clamp-2 text-sm font-semibold tracking-tight text-gray-900">
                {item.name}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Harga Jual</span>
                  <span className="text-primary font-bold">
                    Rp {item.price.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">HPP</span>
                  <span className="font-medium">
                    Rp {item.cost.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#eee9e2] pt-2 text-sm">
                  <span className="text-gray-500">Profit</span>
                  <span className="font-semibold text-success">
                    Rp {(item.price - item.cost).toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 border-t border-[#eee9e2] pt-3">
                <button
                  onClick={() => handleEdit(item)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#e4dfd6] bg-white px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-[#f5f2ec]"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-rose-700 transition-colors hover:bg-rose-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#d9d3ca] bg-white/70 p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Tidak ada menu ditemukan</h3>
          <p className="text-gray-600">Coba ubah filter atau kata kunci pencarian</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm">
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)]">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#eee9e2] p-5 sm:p-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">
                  {editingItem ? "Edit Menu" : "Tambah Menu Baru"}
                </h2>
                <p className="text-gray-600 text-sm">Lengkapi informasi menu di bawah ini</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 gap-5 overflow-y-auto p-5 md:grid-cols-5 md:gap-6 sm:p-6">
              {/* Left Column - Image Upload (2 cols) */}
              <div className="space-y-4 md:col-span-2">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Gambar Menu
                  </label>
                  <div className="relative">
                    {imagePreview ? (
                      <div className="group relative h-48 overflow-hidden rounded-2xl border border-[#e9e4dc] bg-[#f2efe9] sm:h-56">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button
                            onClick={() => {
                              setImagePreview("");
                              setFormData({ ...formData, image: "" });
                            }}
                            className="p-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5 text-white" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d9d3ca] bg-[#faf9f6] transition-all hover:border-primary hover:bg-[#f8eee8] sm:h-56">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0ece5]">
                          <Upload className="w-6 h-6 text-gray-500" />
                        </div>
                        <span className="text-sm font-medium text-gray-700 mb-1">Upload Gambar</span>
                        <span className="text-xs text-gray-500">PNG, JPG hingga 5MB</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Toggle Switches */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-[#e9e4dc] bg-[#faf9f6] p-3">
                    <div>
                      <p className="font-semibold text-sm">Izinkan ½ Porsi</p>
                      <p className="text-xs text-gray-600">Customer bisa pesan setengah porsi</p>
                    </div>
                    <button
                      onClick={() => setFormData({ ...formData, allow_half_portion: !formData.allow_half_portion })}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        formData.allow_half_portion ? "bg-primary" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow ${
                          formData.allow_half_portion ? "translate-x-6" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#e9e4dc] bg-[#faf9f6] p-3">
                    <div>
                      <p className="font-semibold text-sm">Status Ketersediaan</p>
                      <p className="text-xs text-gray-600">Menu tersedia untuk dijual</p>
                    </div>
                    <button
                      onClick={() => setFormData({ ...formData, available: !formData.available })}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        formData.available ? "bg-green-500" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow ${
                          formData.available ? "translate-x-6" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column - Form Fields (3 cols) */}
              <div className="space-y-4 md:col-span-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Kode Menu
                    </label>
                    <div className="relative">
                      <Input
                        type="text"
                        value={formData.code || "Pilih kategori dulu"}
                        readOnly
                        className="cursor-not-allowed bg-[#f7f5f0] pr-20"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <span className="text-xs font-medium text-gray-500 bg-gray-200 px-2 py-0.5 rounded">
                          Auto
                        </span>
                        <Lock className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Kategori
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#e1ddd5] bg-white px-3.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="Starters">Starters</option>
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Supper">Supper</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Beverages">Beverages</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Nama Menu
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Schezwan Egg Noodles"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Deskripsi
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Deskripsi singkat menu..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-[#e1ddd5] px-3.5 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Harga Jual (Rp)
                    </label>
                    <Input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                      placeholder="24000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      HPP / Cost (Rp)
                    </label>
                    <Input
                      type="number"
                      value={formData.cost}
                      onChange={(e) => setFormData({ ...formData, cost: parseInt(e.target.value) || 0 })}
                      placeholder="12000"
                    />
                  </div>
                </div>

                {/* Profit Display */}
                {formData.price > 0 && formData.cost > 0 && (
                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700">Profit per Item</span>
                      <span className="text-xl font-bold text-green-600">
                        Rp {(formData.price - formData.cost).toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Margin Keuntungan</span>
                      <span className="text-sm font-semibold text-green-600">
                        {((formData.price - formData.cost) / formData.price * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex gap-3 border-t border-[#eee9e2] bg-[#faf9f6] p-5 sm:p-6">
              <Button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-[#e4dfd6] bg-white text-gray-600 hover:bg-[#f5f2ec]"
              >
                Batal
              </Button>
              <Button
                onClick={handleSave}
                className="flex-1"
              >
                {editingItem ? "Update Menu" : "Simpan Menu"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5">
          <div className={`flex items-center gap-3 rounded-2xl px-5 py-4 shadow-lg ${
            toastType === "success" 
              ? "bg-green-500 text-white" 
              : "bg-red-500 text-white"
          }`}>
            {toastType === "success" ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
            <span className="font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Category Change Confirmation Dialog */}
      <ConfirmDialog
        isOpen={itemToDelete !== null}
        title="Hapus menu?"
        description={itemToDelete ? `Menu "${itemToDelete.name}" akan dihapus dari daftar.` : ""}
        onConfirm={confirmDelete}
        onClose={() => setItemToDelete(null)}
      />

      {showCategoryChangeDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#16231f]/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/70 bg-white p-6 shadow-[0_28px_90px_-28px_rgba(20,35,30,0.45)]">
            <h3 className="text-xl font-bold mb-3">Konfirmasi Perubahan Kategori</h3>
            <p className="text-gray-600 mb-6">
              Mengubah kategori akan mengubah kode menu secara otomatis. Apakah Anda yakin ingin melanjutkan?
            </p>
            <div className="flex gap-3">
              <Button
                onClick={cancelCategoryChange}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                Batal
              </Button>
              <Button
                onClick={confirmCategoryChange}
                className="flex-1"
              >
                Ya, Lanjutkan
              </Button>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
