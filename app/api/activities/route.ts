export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 1. GET: Ambil Daftar Kegiatan
export async function GET() {
  try {
    const activities = await prisma.activity.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(activities);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Gagal mengambil data' },
      { status: 500 }
    );
  }
}

// 2. POST: Tambah Kegiatan
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;

    // Contoh data sederhana / simpan ke Prisma
    const newActivity = await prisma.activity.create({
      data: {
        title,
        category,
        description,
        imageUrl: '/placeholder.jpg', // ganti sesuai logic upload Anda
      },
    });

    return NextResponse.json({ success: true, data: newActivity });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Gagal menambah kegiatan' },
      { status: 500 }
    );
  }
}

// 3. DELETE: Hapus Kegiatan
export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    await prisma.activity.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Gagal menghapus kegiatan' },
      { status: 500 }
    );
  }
}
