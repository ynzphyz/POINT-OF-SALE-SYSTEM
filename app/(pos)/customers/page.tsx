"use client";

import { useState } from "react";
import { Search, Plus, Phone, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { customers } from "@/lib/mock-data";
import { formatCurrency, formatDate, getInitials, getAvatarColor } from "@/lib/utils";

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery)
  );

  return (
    <div className="min-h-full p-5 sm:p-7">
      {/* Header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Customer book
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Riwayat dan informasi pelanggan restoran
          </p>
        </div>
        <Button className="shadow-sm shadow-primary/15">
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Search */}
      <div className="mb-5 flex items-center justify-between gap-4 rounded-2xl border border-[#e9e4dc] bg-white p-3 shadow-sm shadow-black/[0.02]">
        <p className="hidden pl-2 text-sm text-gray-500 sm:block">
          {filteredCustomers.length} pelanggan terdaftar
        </p>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {filteredCustomers.map((customer) => (
          <div
            key={customer.id}
            className="group rounded-2xl border border-[#e9e4dc] bg-white p-5 shadow-[0_8px_24px_-22px_rgba(35,42,37,0.35)] transition duration-200 hover:-translate-y-0.5 hover:border-[#d8cfc3] hover:shadow-[0_18px_32px_-24px_rgba(35,42,37,0.35)]"
          >
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div
                className={`h-14 w-14 rounded-2xl ${getAvatarColor(
                  customer.name
                )} flex flex-shrink-0 items-center justify-center shadow-sm`}
              >
                <span className="text-lg font-semibold text-white">
                  {getInitials(customer.name)}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="mb-1 text-base font-semibold tracking-tight text-gray-900">
                  {customer.name}
                </h3>
                
                <div className="mb-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Phone className="h-3.5 w-3.5 text-gray-400" />
                    <span>{customer.phone}</span>
                  </div>
                  {customer.email && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Mail className="h-3.5 w-3.5 text-gray-400" />
                      <span className="truncate">{customer.email}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-[#eee9e2] pt-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Visits
                    </p>
                    <p className="mt-1 font-semibold text-gray-800">
                      {customer.totalVisits}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Total spent
                    </p>
                    <p className="mt-1 font-semibold text-primary">
                      {formatCurrency(customer.totalSpent)}
                    </p>
                  </div>
                </div>

                {customer.lastVisit && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Last visit: {formatDate(customer.lastVisit)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#d9d3ca] bg-white/70 py-16 text-center text-gray-400">
          <p>No customers found</p>
        </div>
      )}
    </div>
  );
}
