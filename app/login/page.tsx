"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Delete, LockKeyhole } from "lucide-react";
import { employees } from "@/lib/mock-data";
import { Employee } from "@/lib/types";
import { getAvatarColor, getInitials } from "@/lib/utils";

export default function LoginPage() {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");

  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee);
    setPin("");
    setPinError("");
  };

  const handlePinInput = (digit: string) => {
    setPinError("");
    setPin((currentPin) => {
      if (currentPin.length >= 6) return currentPin;
      return currentPin + digit;
    });
  };

  const handlePinDelete = () => {
    setPin((currentPin) => currentPin.slice(0, -1));
    setPinError("");
  };

  const handleStartShift = () => {
    if (!selectedEmployee || pin.length !== 6) return;

    if (pin === selectedEmployee.pin) {
      localStorage.setItem("currentEmployee", JSON.stringify(selectedEmployee));
      window.location.href = "/";
      return;
    }

    setPin("");
    setPinError("PIN belum cocok. Silakan coba lagi.");
  };

  const handleBack = () => {
    setSelectedEmployee(null);
    setPin("");
    setPinError("");
  };

  return (
    <main className="fixed inset-0 h-[100dvh] overflow-hidden bg-[#f3f2ee] p-2 text-slate-900 sm:p-4 lg:p-6">
      <div className="mx-auto grid h-full w-full max-w-6xl grid-rows-[88px_minmax(0,1fr)] overflow-hidden rounded-[24px] bg-white shadow-[0_28px_90px_-42px_rgba(15,35,29,0.35)] sm:grid-rows-[96px_minmax(0,1fr)] sm:rounded-[28px] lg:grid-cols-[0.88fr_1.12fr] lg:grid-rows-1">
        <section className="relative flex h-full items-center justify-between overflow-hidden bg-[#18352d] px-5 py-3 text-white sm:px-7 lg:flex-col lg:items-start lg:justify-between lg:px-12 lg:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full border border-white/[0.08]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-white/[0.07]"
          />
          <div className="relative">
            <div className="flex items-center gap-3">
              <Image
                src="/restro-pos-mark.svg"
                alt=""
                width={52}
                height={52}
                priority
                className="h-10 w-10 sm:h-11 sm:w-11 lg:h-[52px] lg:w-[52px]"
              />
              <div>
                <p className="text-base font-semibold tracking-tight sm:text-lg">Restro POS</p>
                <p className="text-[10px] tracking-[0.18em] text-white/55 sm:text-xs">
                  RESTAURANT SYSTEM
                </p>
              </div>
            </div>
          </div>

          <p className="relative ml-3 text-right text-xs text-white/65 sm:text-sm lg:hidden">
            Pesanan lebih mudah, layanan lebih lancar.
          </p>

          <div className="relative hidden max-w-md lg:mb-5 lg:block">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f6a66f]" />
              Ruang kerja tim Anda
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Pelayanan yang baik dimulai dari sini.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65 sm:text-base">
              Masuk untuk mengelola pesanan dan memulai shift dengan lebih
              mudah.
            </p>
          </div>

          <p className="relative hidden text-xs tracking-wide text-white/40 lg:block">
            MADE FOR HOSPITALITY
          </p>
        </section>

        <section className="flex min-h-0 items-center justify-center overflow-hidden px-3 py-3 sm:px-7 sm:py-4 lg:px-10 lg:py-6 xl:px-14">
          <div className="w-full max-w-xl">
            {!selectedEmployee ? (
              <>
                <div className="mb-3 sm:mb-4">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c66b36] sm:text-xs">
                    Akses staf
                  </p>
                  <h2 className="text-lg font-semibold tracking-tight sm:text-2xl lg:text-3xl">
                    Siapa yang bertugas hari ini?
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                    Pilih profil Anda untuk melanjutkan ke kasir.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {employees.map((employee) => (
                    <button
                      key={employee.id}
                      type="button"
                      onClick={() => handleEmployeeSelect(employee)}
                      className="group flex min-h-[62px] min-w-0 items-center gap-2 rounded-xl border border-slate-200/90 bg-white p-2 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#d98a5a]/60 hover:bg-[#fffcf8] hover:shadow-[0_12px_28px_-20px_rgba(94,57,35,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5a] focus-visible:ring-offset-2 sm:min-h-[70px] sm:gap-2.5 sm:rounded-2xl sm:p-2.5"
                    >
                      <span
                        className={`flex shrink-0 items-center justify-center rounded-full ${getAvatarColor(
                          employee.name
                        )} h-9 w-9 text-xs font-semibold text-white shadow-sm sm:h-10 sm:w-10 sm:text-sm`}
                      >
                        {getInitials(employee.name)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-semibold text-slate-800 sm:text-xs sm:text-sm">
                          {employee.name}
                        </span>
                        <span className="mt-0.5 block text-[10px] capitalize text-slate-500 sm:text-xs">
                          {employee.role}
                        </span>
                      </span>
                      <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#c66b36] sm:block" />
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-center text-[10px] text-slate-400 sm:mt-4 sm:text-xs">
                  Profil hanya digunakan untuk memulai shift di perangkat ini.
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleBack}
                  className="mb-3 inline-flex items-center gap-2 rounded-lg text-xs font-medium text-slate-500 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5a] focus-visible:ring-offset-2 sm:mb-4 sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Ganti profil
                </button>

                <div className="mb-3 sm:mb-4">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c66b36] sm:text-xs">
                    Mulai shift
                  </p>
                  <h2 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
                    Masukkan PIN Anda
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Gunakan PIN 6 digit untuk melanjutkan.
                  </p>
                </div>

                <div className="mb-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-[#fbfaf8] p-2.5 sm:mb-4 sm:rounded-2xl sm:p-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${getAvatarColor(
                      selectedEmployee.name
                    )} text-sm font-semibold text-white sm:h-11 sm:w-11`}
                  >
                    {getInitials(selectedEmployee.name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-slate-800">
                      {selectedEmployee.name}
                    </span>
                    <span className="mt-0.5 block text-xs capitalize text-slate-500">
                      {selectedEmployee.role}
                    </span>
                  </span>
                </div>

                <div className="mb-3">
                  <div
                    aria-label={`${pin.length} dari 6 digit PIN terisi`}
                    className="flex justify-center gap-2.5 sm:gap-3"
                  >
                    {Array.from({ length: 6 }, (_, index) => (
                      <span
                        key={index}
                        className={`flex h-10 w-9 items-center justify-center rounded-lg border transition-colors sm:h-11 sm:w-10 sm:rounded-xl ${
                          pin.length > index
                            ? "border-[#18352d] bg-[#18352d]"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        {pin.length > index && (
                          <span className="h-2.5 w-2.5 rounded-full bg-white" />
                        )}
                      </span>
                    ))}
                  </div>
                  <p
                    aria-live="polite"
                    className={`mt-1 min-h-4 text-center text-[10px] sm:text-xs ${
                      pinError ? "text-red-600" : "text-slate-400"
                    }`}
                  >
                    {pinError || "PIN Anda tidak akan ditampilkan."}
                  </p>
                </div>

                <div className="mx-auto mb-3 grid max-w-sm grid-cols-3 gap-2 sm:mb-4 sm:gap-2.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => handlePinInput(digit.toString())}
                      aria-label={`Digit ${digit}`}
                      className="h-10 rounded-lg border border-slate-200/80 bg-white text-base font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5a] sm:h-11 sm:rounded-xl sm:text-lg"
                    >
                      {digit}
                    </button>
                  ))}
                  <span aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => handlePinInput("0")}
                    aria-label="Digit 0"
                    className="h-10 rounded-lg border border-slate-200/80 bg-white text-base font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5a] sm:h-11 sm:rounded-xl sm:text-lg"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={handlePinDelete}
                    aria-label="Hapus digit terakhir"
                    className="flex h-10 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5a] sm:h-11 sm:rounded-xl"
                  >
                    <Delete className="h-5 w-5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleStartShift}
                  disabled={pin.length !== 6}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#18352d] px-5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#23483d] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:text-sm"
                >
                  <LockKeyhole className="h-4 w-4" />
                  Mulai shift
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-2 text-center text-[10px] text-slate-400 sm:mt-3 sm:text-xs">
                  Lupa PIN? Hubungi administrator restoran Anda.
                </p>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
