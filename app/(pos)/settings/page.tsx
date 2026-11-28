"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RESTAURANT_INFO } from "@/lib/constants";

export default function SettingsPage() {
  return (
    <div className="min-h-full max-w-5xl p-5 sm:p-7">
      {/* Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Workspace
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Informasi restoran, pajak, dan preferensi struk
        </p>
      </div>

      <div className="space-y-4">
        {/* Restaurant Info */}
        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02] sm:p-6">
          <div className="mb-5 border-b border-[#eee9e2] pb-4">
            <h2 className="text-base font-semibold tracking-tight text-gray-900">
              Restaurant Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">Informasi dasar yang ditampilkan pada operasional restoran.</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Restaurant Name
              </label>
              <Input defaultValue={RESTAURANT_INFO.name} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address
              </label>
              <Input defaultValue={RESTAURANT_INFO.address} />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <Input defaultValue={RESTAURANT_INFO.phone} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <Input defaultValue={RESTAURANT_INFO.email} />
              </div>
            </div>
          </div>
        </div>

        {/* Tax Settings */}
        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02] sm:p-6">
          <div className="mb-5 border-b border-[#eee9e2] pb-4">
            <h2 className="text-base font-semibold tracking-tight text-gray-900">Tax & Charges</h2>
            <p className="mt-1 text-sm text-gray-500">Atur komponen tambahan pada transaksi.</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Tax (PPN)</p>
                <p className="text-sm text-gray-500">Value Added Tax</p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  defaultValue="11"
                  className="w-20 text-right"
                />
                <span className="text-gray-600">%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Service Charge</p>
                <p className="text-sm text-gray-500">Additional service fee</p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  defaultValue="0"
                  className="w-20 text-right"
                />
                <span className="text-gray-600">%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Receipt Settings */}
        <div className="rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-sm shadow-black/[0.02] sm:p-6">
          <div className="mb-5 border-b border-[#eee9e2] pb-4">
            <h2 className="text-base font-semibold tracking-tight text-gray-900">Receipt Settings</h2>
            <p className="mt-1 text-sm text-gray-500">Pesan yang dicetak pada struk pelanggan.</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Receipt Header
              </label>
              <Input defaultValue="Thank you for dining with us!" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Receipt Footer
              </label>
              <Input defaultValue="Please come again!" />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button size="lg">Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
