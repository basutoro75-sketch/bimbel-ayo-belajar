'use client';

import React, { useState } from 'react';
import { Building, CheckCircle2 } from 'lucide-react';

interface OfficeData {
  name: string;
  phone: string;
  address: string;
  email: string;
  description: string;
  mapsEmbedUrl: string;
}

export default function OfficeForm({
  initialData,
  onSaveAction,
}: {
  initialData: OfficeData;
  onSaveAction: (formData: FormData) => Promise<{ success: boolean; message?: string }>;
}) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    const res = await onSaveAction(formData);

    setLoading(false);
    if (res.success) {
      setStatus('Perubahan informasi kantor berhasil disimpan!');
      setTimeout(() => setStatus(null), 4000);
    } else {
      alert('Gagal menyimpan: ' + (res.message || 'Terjadi kesalahan'));
    }
  }

  return (
    <div className="bg-slate-900/60 border border-amber-500/30 rounded-xl p-6 shadow-xl relative">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Building className="w-5 h-5 text-amber-400" />
          <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
            Pengaturan Alamat & Kontak Kantor
          </h2>
        </div>
        {status && (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded text-xs font-semibold animate-pulse">
            <CheckCircle2 className="w-4 h-4" />
            {status}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="text-slate-400 block mb-1">Nama Lembaga</label>
          <input
            name="name"
            defaultValue={initialData.name}
            required
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2.5 rounded text-slate-200 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-slate-400 block mb-1">No. Kontak / WhatsApp Layanan</label>
          <input
            name="phone"
            defaultValue={initialData.phone}
            required
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2.5 rounded text-slate-200 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-slate-400 block mb-1">Alamat Lengkap Kantor</label>
          <input
            name="address"
            defaultValue={initialData.address}
            required
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2.5 rounded text-slate-200 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-slate-400 block mb-1">Email Resmi</label>
          <input
            name="email"
            defaultValue={initialData.email}
            required
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2.5 rounded text-slate-200 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-slate-400 block mb-1">Deskripsi Fasilitas</label>
          <input
            name="description"
            defaultValue={initialData.description}
            required
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2.5 rounded text-slate-200 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-slate-400 block mb-1">URL Google Maps (Embed `src="..."`)</label>
          <input
            name="mapsEmbedUrl"
            defaultValue={initialData.mapsEmbedUrl}
            required
            className="w-full bg-slate-950 border border-slate-800 px-3 py-2.5 rounded text-slate-200 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-amber-500 text-slate-950 rounded font-bold hover:brightness-110 disabled:opacity-50 cursor-pointer shadow-lg shadow-amber-500/20 flex items-center gap-2"
          >
            {loading ? 'Menyimpan ke Database...' : 'Simpan Perubahan Kantor'}
          </button>
        </div>
      </form>
    </div>
  );
}