import React from 'react';
import { Sparkles, MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let programs: any[] = [];
  let activities: any[] = [];

  try {
    programs = await prisma.program.findMany({ orderBy: { createdAt: 'desc' } });
    activities = await prisma.activity.findMany({ orderBy: { date: 'desc' }, take: 6 });
  } catch {
    programs = [];
    activities = [];
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-black">
      <div className="bg-gradient-to-r from-amber-700 via-yellow-500 to-amber-700 text-slate-950 py-1.5 px-4 text-center font-bold text-xs tracking-widest uppercase">
        Executive Learning Academy — Pendaftaran Gelombang Eksklusif Dibuka
      </div>

      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-amber-500/20 backdrop-blur-md sticky top-0 z-50 bg-slate-950/80">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-amber-500/20">
            AB
          </div>
          <span className="text-xl font-serif font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
            AYO BELAJAR
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#program" className="text-slate-300 hover:text-amber-400 transition">Program Kelas</a>
          <a href="#kegiatan" className="text-slate-300 hover:text-amber-400 transition">Kegiatan</a>
          <a href="#lokasi" className="text-slate-300 hover:text-amber-400 transition">Lokasi & Kontak</a>
          <Link href="/admin" className="px-5 py-2 rounded-full border border-amber-500/50 text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition font-semibold text-xs tracking-wider uppercase">
            Portal Admin
          </Link>
        </div>
      </nav>

      <header className="relative py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold tracking-wider mb-6">
          <Sparkles className="w-4 h-4" /> Platinum Standard Tutoring & Career Academy
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-extrabold tracking-tight max-w-4xl mx-auto leading-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-300 to-yellow-500">
          Membangun Keunggulan Intelektual Generasi Terbaik
        </h1>
        <p className="mt-6 text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Bimbel Ayo Belajar menghadirkan kurikulum komprehensif, simulasi digital modern, dan pendampingan intensif bergaransi prestasi.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#program" className="px-8 py-3.5 rounded-md bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold hover:brightness-110 shadow-lg shadow-amber-500/20 transition">
            Eksplorasi Program
          </a>
          <a href="#lokasi" className="px-8 py-3.5 rounded-md border border-amber-500/50 text-amber-300 hover:bg-amber-500/10 transition">
            Konsultasi Akademik
          </a>
        </div>
      </header>

      <section id="program" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-widest font-bold">Pilihan Kurikulum</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-100 mt-2">Program Bimbingan Unggulan</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.length === 0 ? (
            <div className="col-span-3 text-center py-12 text-slate-500 text-sm border border-dashed border-slate-800 rounded-xl">
              Program bimbingan siap dikelola melalui dashboard Admin.
            </div>
          ) : (
            programs.map((p) => (
              <div key={p.id} className="bg-slate-900/50 border border-amber-500/20 rounded-xl p-8 hover:border-amber-500/60 transition flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-400 tracking-wider uppercase">{p.category}</span>
                  <h3 className="text-2xl font-serif font-bold text-slate-100 mt-2">{p.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Durasi: {p.duration}</p>
                  <div className="mt-6 text-3xl font-bold text-amber-300 font-serif">
                    Rp {Number(p.price).toLocaleString('id-ID')}
                  </div>
                  <div className="mt-6 space-y-2.5">
                    {p.features?.map((f: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <a href="#lokasi" className="mt-8 block text-center py-2.5 rounded border border-amber-500/50 text-amber-300 font-semibold hover:bg-amber-500 hover:text-slate-950 transition text-sm">
                  Daftar Kelas Ini
                </a>
              </div>
            ))
          )}
        </div>
      </section>

      <section id="kegiatan" className="py-20 bg-slate-900/40 border-t border-slate-900 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-xs uppercase tracking-widest font-bold">Galeri Aktivitas</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-100 mt-2">Kegiatan & Suasana Belajar</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activities.length === 0 ? (
              <div className="col-span-3 text-center py-12 text-slate-500 text-sm border border-dashed border-slate-800 rounded-xl">
                Dokumentasi aktivitas bimbingan belajar dapat dipantau di sini.
              </div>
            ) : (
              activities.map((act) => (
                <div key={act.id} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden group hover:border-amber-500/50 transition">
                  <div className="h-48 bg-slate-900 relative overflow-hidden">
                    <img src={act.imageUrl || '/placeholder.jpg'} alt={act.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">{act.category}</span>
                    <h3 className="font-serif font-bold text-slate-200 mt-1">{act.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3">{act.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section id="lokasi" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-400 text-xs uppercase tracking-widest font-bold">Lokasi Resmi</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-100 mt-2">Kunjungi Kampus Utama</h2>
            <p className="text-slate-400 text-sm mt-4 leading-relaxed">
              Fasilitas ruang belajar modern ber-AC, studio konsultasi privat, serta laboratorium try-out berbasis CAT.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span className="text-slate-300">Pusat Pembelajaran Bimbel Ayo Belajar, Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400" />
                <span className="text-slate-300">+62 812-3456-7890 (Layanan Siswa)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400" />
                <span className="text-slate-300">info@ayobelajar.com</span>
              </div>
            </div>
          </div>
          <div className="h-80 w-full rounded-xl overflow-hidden border border-amber-500/30 shadow-2xl">
            <iframe
              title="Lokasi Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126500.0!2d110.36!3d-7.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNDcnMjQuMCJTIDExMMKwMjEnMzYuMCJF!5e0!3m2!1sid!2sid!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer className="py-8 border-t border-slate-900 text-center text-xs text-slate-500">
        © 2026 Bimbel AYO BELAJAR. Seluruh hak cipta dilindungi.
      </footer>
    </div>
  );
}