'use client';

import React, { useState, useEffect } from 'react';
import { Building, Image as ImageIcon, Users, Award, Lock, LogOut, Trash2, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Data State
  const [office, setOffice] = useState({
    name: 'Bimbel Ayo Belajar Unit Cawan Widodomartani',
    address: 'Area Sawah, Widodomartani, Kec. Ngemplak, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55584',
    phone: '087880724907',
    email: 'basutoro75@gmail.com',
    description: 'Fasilitas ruang belajar nyaman',
    mapsEmbedUrl: '',
  });

  const [template, setTemplate] = useState({
    signatoryName: 'Bambang Sugiantoro, S.Kom., M.Kom.',
    signatoryRole: 'Direktur Bimbel Ayo Belajar',
    titleText: 'SERTIFIKAT KELULUSAN & PENGHARGAAN',
    subtitleText: 'Diberikan sebagai bukti kelulusan & pencapaian kompetensi komprehensif',
  });

  const [activities, setActivities] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);

  const showAlert = (msg: string) => {
    setAlertMessage(msg);
    setTimeout(() => setAlertMessage(null), 4000);
  };

  // Cek Status Login
  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (passwordInput === 'admin123' || passwordInput === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
      loadAdminData();
    } else {
      setAuthError('Kata sandi admin salah!');
    }
  }

  // Ambil Data Admin
  async function loadAdminData() {
    try {
      const res = await fetch('/api/admin-data');
      if (res.ok) {
        const data = await res.json();
        if (data.office) setOffice(data.office);
        if (data.template) setTemplate(data.template);
        if (data.activities) setActivities(data.activities);
        if (data.students) setStudents(data.students);
      }
    } catch {
      // Menggunakan data awal
    }
  }

  // 1. Simpan Kantor
  async function handleSaveOffice(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/admin-actions?action=saveOffice', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        showAlert('Pengaturan kantor berhasil disimpan!');
        loadAdminData();
      } else {
        alert('Gagal: ' + data.message);
      }
    } catch (err: any) {
      setLoading(false);
      alert('Gagal menyimpan: ' + err.message);
    }
  }

  // 2. Simpan Penandatangan
  async function handleSaveSignatory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/admin-actions?action=saveSignatory', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        showAlert('Data pimpinan sertifikat berhasil disimpan!');
        loadAdminData();
      } else {
        alert('Gagal: ' + data.message);
      }
    } catch (err: any) {
      setLoading(false);
      alert('Gagal menyimpan: ' + err.message);
    }
  }

  // 3. Upload Foto Kegiatan
  async function handleUploadActivity(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        showAlert('Foto kegiatan berhasil diunggah!');
        form.reset();
        loadAdminData();
      } else {
        alert('Gagal: ' + data.message);
      }
    } catch (err: any) {
      setLoading(false);
      alert('Gagal mengunggah: ' + err.message);
    }
  }

  // Hapus Kegiatan
  async function handleDeleteActivity(id: string) {
    if (!confirm('Hapus dokumentasi ini?')) return;
    try {
      const res = await fetch('/api/activities', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        showAlert('Kegiatan berhasil dihapus.');
        loadAdminData();
      }
    } catch (err: any) {
      alert('Gagal menghapus: ' + err.message);
    }
  }

  // 4. Tambah Siswa
  async function handleAddStudent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch('/api/admin-actions?action=addStudent', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        showAlert('Siswa baru berhasil ditambahkan!');
        form.reset();
        loadAdminData();
      }
    } catch (err: any) {
      setLoading(false);
      alert('Gagal menambah siswa: ' + err.message);
    }
  }

  // Hapus Siswa
  async function handleDeleteStudent(id: string) {
    if (!confirm('Hapus data siswa ini?')) return;
    try {
      const res = await fetch('/api/admin-actions?action=deleteStudent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        showAlert('Data siswa berhasil dihapus.');
        loadAdminData();
      }
    } catch (err: any) {
      alert('Gagal: ' + err.message);
    }
  }

  // Terbitkan Sertifikat
  async function handleIssueCert(studentId: string) {
    try {
      const res = await fetch('/api/admin-actions?action=issueCert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      });
      const data = await res.json();
      if (data.success) {
        showAlert('Sertifikat berhasil diterbitkan!');
        loadAdminData();
      }
    } catch (err: any) {
      alert('Gagal menerbitkan: ' + err.message);
    }
  }

  // FORM LOGIN ADMIN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-emerald-200">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-600/30">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-emerald-950">Portal Masuk Admin</h1>
            <p className="text-xs text-emerald-700 mt-1 font-medium">Bimbel Ayo Belajar — Akses Manajemen</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 font-semibold block mb-1.5">Kata Sandi Administrator</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Ketik: admin123"
                className="w-full bg-slate-50 border border-slate-300 px-4 py-3 rounded-xl text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:bg-white"
              />
            </div>

            {authError && (
              <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 text-rose-600 text-xs rounded-xl font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/25 text-sm transition cursor-pointer"
            >
              Masuk Dashboard Admin
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-slate-500 hover:text-emerald-700 transition font-medium">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // DASHBOARD ADMIN PENUH
  return (
    <div className="min-h-screen bg-[#f4f7f4] text-slate-800 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Admin */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-emerald-200 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-serif font-bold text-emerald-950">Panel Kontrol Administrator</h1>
            <p className="text-xs text-emerald-700 mt-1 font-medium">Pengaturan Alamat Kantor, Pimpinan Sertifikat, Galeri Kegiatan, & Siswa</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="px-4 py-2 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold hover:bg-emerald-100 transition">
              Lihat Website
            </Link>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl text-xs font-bold hover:bg-rose-600 hover:text-white transition flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Keluar
            </button>
          </div>
        </div>

        {alertMessage && (
          <div className="flex items-center gap-2 p-4 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-2xl text-xs font-bold animate-pulse">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" /> {alertMessage}
          </div>
        )}

        {/* 1. ALAMAT & KONTAK */}
        <div className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-emerald-100">
            <Building className="w-5 h-5 text-emerald-700" />
            <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-wider">1. Pengaturan Alamat & Kontak Kantor</h2>
          </div>
          <form onSubmit={handleSaveOffice} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Nama Lembaga</label>
              <input name="name" defaultValue={office.name} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">No. Kontak / WhatsApp</label>
              <input name="phone" defaultValue={office.phone} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="text-slate-600 font-semibold block mb-1">Alamat Lengkap</label>
              <input name="address" defaultValue={office.address} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Email Resmi</label>
              <input name="email" defaultValue={office.email} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Deskripsi Fasilitas</label>
              <input name="description" defaultValue={office.description} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="text-slate-600 font-semibold block mb-1">URL Google Maps</label>
              <input name="mapsEmbedUrl" defaultValue={office.mapsEmbedUrl} placeholder="https://..." className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div className="md:col-span-2 flex justify-end pt-2">
              <button type="submit" disabled={loading} className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold transition shadow-md shadow-emerald-700/20 cursor-pointer">
                {loading ? 'Menyimpan...' : 'Simpan Perubahan Kantor'}
              </button>
            </div>
          </form>
        </div>

        {/* 2. PENGATURAN SERTIFIKAT */}
        <div className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-emerald-100">
            <UserCheck className="w-5 h-5 text-emerald-700" />
            <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-wider">2. Pengaturan Penandatangan Sertifikat</h2>
          </div>
          <form onSubmit={handleSaveSignatory} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Nama Pimpinan (Beserta Gelar)</label>
              <input name="signatoryName" defaultValue={template.signatoryName} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Jabatan Pimpinan</label>
              <input name="signatoryRole" defaultValue={template.signatoryRole} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Judul Sertifikat</label>
              <input name="titleText" defaultValue={template.titleText} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Subjudul Sertifikat</label>
              <input name="subtitleText" defaultValue={template.subtitleText} required className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div className="md:col-span-2 flex justify-end pt-2">
              <button type="submit" disabled={loading} className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold transition shadow-md shadow-emerald-700/20 cursor-pointer">
                {loading ? 'Menyimpan...' : 'Simpan Pengaturan Sertifikat'}
              </button>
            </div>
          </form>
        </div>

        {/* 3. CRUD FOTO KEGIATAN */}
        <div className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-emerald-100">
            <ImageIcon className="w-5 h-5 text-emerald-700" />
            <h2 className="text-sm font-bold text-emerald-950 uppercase tracking-wider">3. Upload Foto & Berita Kegiatan</h2>
          </div>
          <form onSubmit={handleUploadActivity} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Judul Kegiatan</label>
              <input name="title" required placeholder="Contoh: Belajar Calistung Ceria" className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Kategori Kegiatan</label>
              <input name="category" required placeholder="Contoh: Kelas Privat / Workshop" className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">Pilih File Foto</label>
              <input type="file" name="image" accept="image/*" required className="w-full bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:bg-emerald-600 file:text-white file:font-semibold hover:file:cursor-pointer" />
            </div>
            <div className="md:col-span-3">
              <label className="text-slate-600 font-semibold block mb-1">Keterangan Kegiatan</label>
              <textarea name="description" required rows={3} placeholder="Deskripsikan keseruan kegiatan..." className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            </div>
            <div className="md:col-span-3 flex justify-end pt-2">
              <button type="submit" disabled={loading} className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold transition shadow-md shadow-emerald-600/20 cursor-pointer">
                {loading ? 'Mengunggah...' : '+ Upload & Publikasikan'}
              </button>
            </div>
          </form>

          {/* Galeri Terunggah */}
          <div className="mt-8 border-t border-emerald-100 pt-6">
            <h3 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-4">Galeri Terunggah ({activities.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activities.length === 0 ? (
                <p className="text-xs text-slate-400 col-span-3">Belum ada foto kegiatan yang diunggah.</p>
              ) : (
                activities.map((act) => (
                  <div key={act.id} className="bg-slate-50 border border-emerald-100 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                    <img src={act.imageUrl} alt={act.title} className="h-36 w-full object-cover" />
                    <div className="p-4 text-xs">
                      <span className="text-[10px] text-emerald-700 font-bold uppercase bg-emerald-100 px-2 py-0.5 rounded">{act.category}</span>
                      <h4 className="font-bold text-slate-900 truncate mt-1.5">{act.title}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">{act.description}</p>
                    </div>
                    <div className="p-4 pt-0 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleDeleteActivity(act.id)}
                        className="flex items-center gap-1 text-[11px] text-rose-600 hover:text-rose-700 font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 4. PENDAFTARAN SISWA */}
        <div className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-emerald-100">
            <Users className="w-5 h-5 text-emerald-700" />
            <h2 className="text-xs font-bold text-emerald-950 uppercase tracking-wider">4. Pendaftaran Siswa Baru</h2>
          </div>
          <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input name="name" required placeholder="Nama Siswa" className="bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            <input name="nisn" required placeholder="NISN / No. Induk" className="bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            <input name="schoolOrigin" required placeholder="Asal Sekolah" className="bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            <input name="program" required placeholder="Program Belajar" className="bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none" />
            <div className="md:col-span-4 flex justify-end">
              <button type="submit" disabled={loading} className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition shadow-md shadow-emerald-700/20 cursor-pointer">
                + Tambah Siswa
              </button>
            </div>
          </form>
        </div>

        {/* 5. TABEL DATA SISWA & SERTIFIKAT */}
        <div className="bg-white border border-emerald-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-700" />
            <h3 className="text-xs font-bold text-emerald-950 uppercase tracking-wider">5. Data Siswa Terdaftar & Sertifikat</h3>
          </div>
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 uppercase font-bold border-b border-slate-200">
              <tr>
                <th className="p-4">Nama & NISN</th>
                <th className="p-4">Asal Sekolah</th>
                <th className="p-4">Program</th>
                <th className="p-4">Status Sertifikat</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">Belum ada data siswa terdaftar.</td>
                </tr>
              ) : (
                students.map((st) => (
                  <tr key={st.id} className="hover:bg-emerald-50/40 transition">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{st.name}</div>
                      <div className="text-[10px] text-slate-500">{st.nisn}</div>
                    </td>
                    <td className="p-4">{st.schoolOrigin}</td>
                    <td className="p-4 font-semibold text-emerald-700">{st.program}</td>
                    <td className="p-4">
                      {st.certificates?.length > 0 ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold">
                          Terbit: {st.certificates[0].certNumber}
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[10px]">Belum Diterbitkan</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {st.certificates?.length > 0 ? (
                          <Link href={`/certificate/${st.certificates[0].id}`} target="_blank" className="px-3 py-1.5 bg-amber-100 border border-amber-300 text-amber-900 rounded-lg hover:bg-amber-500 hover:text-white font-bold transition">
                            Cetak
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleIssueCert(st.id)}
                            className="px-3 py-1.5 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition cursor-pointer font-bold"
                          >
                            Terbitkan
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteStudent(st.id)}
                          className="px-3 py-1.5 bg-rose-50 border border-rose-200 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition cursor-pointer font-bold"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}