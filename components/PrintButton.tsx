'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold rounded-lg shadow-lg hover:brightness-110 transition cursor-pointer text-xs"
    >
      <Printer className="w-4 h-4" />
      Cetak / Simpan PDF
    </button>
  );
}