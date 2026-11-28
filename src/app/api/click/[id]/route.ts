import { NextResponse } from 'next/server';
import { incrementClick } from '@/lib/db';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: 'ID talab qilinadi' }, { status: 400 });
    }

    const updated = await incrementClick(id);
    if (!updated) {
      return NextResponse.json({ error: 'Havola topilmadi' }, { status: 404 });
    }

    return NextResponse.json({ success: true, link: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Klikni saqlashda xatolik' }, { status: 500 });
  }
}
