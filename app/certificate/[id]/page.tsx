import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import PrintButton from '@/components/PrintButton';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let cert: any = null;
  try {
    cert = await (prisma as any).certificate.findUnique({
      where: { id },
      include: {
        student: true,
        template: true,
      },
    });
  } catch {
    cert = null;
  }

  if (!cert) return notFound();

  const template = cert.template || {
    name: 'Standar Platinum',
    titleText: 'SERTIFIKAT KELULUSAN & PENGHARGAAN',
    subtitleText: 'Diberikan sebagai bukti kelulusan & pencapaian kompetensi komprehensif',
    signatoryName: 'Zulaika Ernawati Sugiarto, S.T.',
    signatoryRole: 'Direktur',
  };

  const student = cert.student || {
    name: 'Nama Siswa',
    nisn: '00000000',
    schoolOrigin: 'Asal Sekolah',
    program: 'Program Bimbingan',
  };

  const dateIssued = new Date(cert.issuedAt || Date.now()).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 md:p-8 print:p-0 print:bg-white text-slate-900 font-serif">
      <PrintButton />

      {/* Frame Sertifikat Ivory Royal Gold */}
      <div className="w-[1050px] max-w-full bg-[#fdfbf7] border-[12px] border-[#c8a24d] rounded-sm p-10 md:p-14 shadow-2xl relative overflow-hidden print:shadow-none print:w-full print:h-[100vh] print:border-[10px] print:border-[#c8a24d] flex flex-col justify-between">
        
        {/* Ornamen Garis Ganda Tipis Emas */}
        <div className="absolute inset-3 border-2 border-[#d4af37]/60 pointer-events-none" />
        <div className="absolute inset-5 border border-[#d4af37]/30 pointer-events-none" />

        {/* Ornamen Sudut */}
        <div className="absolute top-7 left-7 w-8 h-8 border-t-2 border-l-2 border-[#b38728] pointer-events-none" />
        <div className="absolute top-7 right-7 w-8 h-8 border-t-2 border-r-2 border-[#b38728] pointer-events-none" />
        <div className="absolute bottom-7 left-7 w-8 h-8 border-b-2 border-l-2 border-[#b38728] pointer-events-none" />
        <div className="absolute bottom-7 right-7 w-8 h-8 border-b-2 border-r-2 border-[#b38728] pointer-events-none" />

        {/* Header Lembaga */}
        <div className="text-center relative z-10 pt-2">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-7 h-7 rounded bg-[#b38728] flex items-center justify-center text-[#fdfbf7] font-sans font-bold text-xs">
              AB
            </div>
            <span className="text-xs font-sans tracking-[0.3em] font-bold text-[#8c6b1f] uppercase">
              Bimbel Ayo Belajar Academy
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest text-[#1e293b] uppercase mt-2">
            {template.titleText}
          </h1>
          <p className="text-[11px] font-sans font-semibold tracking-wider text-[#64748b] mt-1 uppercase">
            Nomor Registrasi: <span className="text-[#8c6b1f] font-bold">{cert.certNumber}</span>
          </p>
        </div>

        {/* Konten Utama Sertifikat */}
        <div className="text-center relative z-10 my-6 space-y-3">
          <p className="italic text-slate-600 text-sm md:text-base">
            {template.subtitleText}
          </p>
          <div className="pt-2">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0f172a] capitalize font-serif underline decoration-[#c8a24d] decoration-1 underline-offset-8">
              {student.name}
            </h2>
            <p className="text-xs font-sans text-slate-500 mt-2 font-medium tracking-wide">
              NISN / ID: {student.nisn} — {student.schoolOrigin}
            </p>
          </div>
          <p className="text-xs md:text-sm text-slate-700 max-w-2xl mx-auto leading-relaxed pt-2 font-sans">
            Telah menyelesaikan seluruh kurikulum dan evaluasi kompetensi pada program{' '}
            <strong className="text-[#8c6b1f] font-serif font-bold">{student.program}</strong> dengan kualifikasi{' '}
            <strong className="text-slate-900 font-semibold">Sangat Memuaskan</strong>.
          </p>
        </div>

        {/* Bagian Bawah: Segel, Verifikasi & Tanda Tangan Pimpinan */}
        <div className="grid grid-cols-3 items-end relative z-10 pt-4 px-4">
          
          {/* 1. Cap / Segel Resmi */}
          <div className="text-center flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#b38728] bg-gradient-to-tr from-[#fbf6ea] to-[#f4e8c1] flex flex-col items-center justify-center text-[#8c6b1f] shadow-inner">
              <span className="text-[9px] font-sans font-bold tracking-widest uppercase">Official</span>
              <span className="text-[8px] font-sans font-extrabold uppercase">Verified</span>
            </div>
            <span className="text-[10px] font-sans text-slate-500 mt-1">Dokumen Sah Digital</span>
          </div>

          {/* 2. Nomor Verifikasi */}
          <div className="text-center">
            <p className="text-[10px] font-sans text-slate-400">Verifikasi Keaslian Sertifikat:</p>
            <p className="text-[10px] font-mono text-slate-600 font-bold">{cert.id.slice(0, 16)}</p>
          </div>

          {/* 3. Penandatangan Tunggal (Tidak Dobel) */}
          <div className="text-center flex flex-col items-center">
            <p className="text-[11px] font-sans text-slate-600 mb-6">
              Ditetapkan di Yogyakarta, {dateIssued}
            </p>
            {/* Garis Tanda Tangan */}
            <div className="w-52 border-b-2 border-slate-700" />
            <p className="text-xs font-bold text-slate-900 mt-2 font-sans">
              {template.signatoryName}
            </p>
            <p className="text-[10px] font-sans text-slate-500 uppercase tracking-wider mt-0.5">
              {template.signatoryRole}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}