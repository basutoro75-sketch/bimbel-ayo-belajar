import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const action = url.searchParams.get('action');

  try {
    if (action === 'saveOffice') {
      const formData = await req.formData();
      const name = formData.get('name') as string;
      const address = formData.get('address') as string;
      const phone = formData.get('phone') as string;
      const email = formData.get('email') as string;
      const description = formData.get('description') as string;
      const mapsEmbedUrl = formData.get('mapsEmbedUrl') as string;

      await prisma.$executeRaw`
        INSERT INTO "OfficeInfo" ("id", "name", "address", "phone", "email", "description", "mapsEmbedUrl", "updatedAt")
        VALUES ('default-office', ${name}, ${address}, ${phone}, ${email}, ${description}, ${mapsEmbedUrl}, NOW())
        ON CONFLICT ("id") DO UPDATE
        SET "name" = ${name},
            "address" = ${address},
            "phone" = ${phone},
            "email" = ${email},
            "description" = ${description},
            "mapsEmbedUrl" = ${mapsEmbedUrl},
            "updatedAt" = NOW();
      `;
      revalidatePath('/');
      return NextResponse.json({ success: true });
    }

    if (action === 'saveSignatory') {
      const formData = await req.formData();
      const signatoryName = formData.get('signatoryName') as string;
      const signatoryRole = formData.get('signatoryRole') as string;
      const titleText = formData.get('titleText') as string;
      const subtitleText = formData.get('subtitleText') as string;

      const current = await (prisma as any).certificateTemplate.findFirst();
      if (current) {
        await (prisma as any).certificateTemplate.update({
          where: { id: current.id },
          data: { signatoryName, signatoryRole, titleText, subtitleText },
        });
      } else {
        await (prisma as any).certificateTemplate.create({
          data: { name: 'Standar Platinum', signatoryName, signatoryRole, titleText, subtitleText, bgBorderColor: '#D4AF37' },
        });
      }
      return NextResponse.json({ success: true });
    }

    if (action === 'addStudent') {
      const formData = await req.formData();
      const name = formData.get('name') as string;
      const nisn = formData.get('nisn') as string;
      const schoolOrigin = formData.get('schoolOrigin') as string;
      const program = formData.get('program') as string;

      await (prisma as any).student.create({
        data: { name, nisn, schoolOrigin, program },
      });
      return NextResponse.json({ success: true });
    }

    if (action === 'deleteStudent') {
      const { id } = await req.json();
      await (prisma as any).student.delete({ where: { id } });
      return NextResponse.json({ success: true });
    }

    if (action === 'issueCert') {
      const { studentId } = await req.json();
      const template = await (prisma as any).certificateTemplate.findFirst();
      const certNumber = `CERT-AB-${Date.now().toString().slice(-6)}`;
      await (prisma as any).certificate.create({
        data: { certNumber, studentId, templateId: template?.id || 'default' },
      });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, message: 'Aksi tidak dikenali' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}