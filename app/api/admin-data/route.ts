import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const rawOffice: any[] = await prisma.$queryRaw`SELECT * FROM "OfficeInfo" LIMIT 1;`;
    const template = await (prisma as any).certificateTemplate.findFirst();
    const rawActs: any[] = await prisma.$queryRaw`SELECT * FROM "Activity" ORDER BY "createdAt" DESC;`;
    const students = await (prisma as any).student.findMany({
      include: { certificates: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      office: rawOffice?.[0] || null,
      template: template || null,
      activities: rawActs || [],
      students: students || [],
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}