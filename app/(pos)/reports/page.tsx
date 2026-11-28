"use client";

import { TrendingUp, ShoppingBag, DollarSign, Star, BarChart3 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function ReportsPage() {
  // Mock data
  const stats = {
    totalSales: 15750000,
    totalOrders: 245,
    avgOrder: 64285,
    bestSeller: "Beef Rendang",
  };

  return (
    <div className="min-h-full p-5 sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Business overview
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          Reports
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Ringkasan performa penjualan restoran
        </p>
      </div>

      {/* Date Range Selector */}
      <div className="mb-5 inline-flex flex-wrap gap-1 rounded-2xl border border-[#e9e4dc] bg-white p-1.5 shadow-sm shadow-black/[0.02]">
        {["Today", "Week", "Month", "Custom"].map((period) => (
          <button
            key={period}
            className="rounded-xl px-4 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-[#f5f2ec] hover:text-gray-900"
          >
            {period}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Total Sales</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7eee8]">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
          </div>
          <p className="text-2xl font-semibold tracking-tight text-gray-900">{formatCurrency(stats.totalSales)}</p>
          <p className="mt-1 text-xs font-medium text-success">+12.5% from last period</p>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Total Orders</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
              <ShoppingBag className="h-5 w-5 text-slate-600" />
            </div>
          </div>
          <p className="text-2xl font-semibold tracking-tight text-gray-900">{stats.totalOrders}</p>
          <p className="mt-1 text-xs font-medium text-success">+8.3% from last period</p>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Average Order</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <TrendingUp className="h-5 w-5 text-emerald-700" />
            </div>
          </div>
          <p className="text-2xl font-semibold tracking-tight text-gray-900">{formatCurrency(stats.avgOrder)}</p>
          <p className="mt-1 text-xs font-medium text-success">+5.2% from last period</p>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Best Seller</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
              <Star className="h-5 w-5 text-amber-700" />
            </div>
          </div>
          <p className="text-xl font-semibold tracking-tight text-gray-900">{stats.bestSeller}</p>
          <p className="mt-1 text-xs text-gray-500">85 orders</p>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02]">
          <h3 className="font-semibold tracking-tight text-gray-900">Sales Trend</h3>
          <p className="mt-1 text-xs text-gray-500">Performa penjualan dari waktu ke waktu</p>
          <div className="mt-5 flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#ddd7cd] bg-[#faf9f6] text-center">
            <BarChart3 className="mb-2 h-7 w-7 text-[#b8afa3]" />
            <p className="text-sm font-medium text-gray-500">Data grafik belum tersedia</p>
            <p className="mt-1 text-xs text-gray-400">Grafik akan tampil saat data penjualan terhubung</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02]">
          <h3 className="font-semibold tracking-tight text-gray-900">Category Breakdown</h3>
          <p className="mt-1 text-xs text-gray-500">Kontribusi tiap kategori terhadap penjualan</p>
          <div className="mt-5 flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#ddd7cd] bg-[#faf9f6] text-center">
            <BarChart3 className="mb-2 h-7 w-7 text-[#b8afa3]" />
            <p className="text-sm font-medium text-gray-500">Data kategori belum tersedia</p>
            <p className="mt-1 text-xs text-gray-400">Ringkasan kategori akan tampil di sini</p>
          </div>
        </div>
      </div>
    </div>
  );
}
