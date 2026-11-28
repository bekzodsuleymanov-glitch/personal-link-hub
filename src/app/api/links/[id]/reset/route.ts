import { NextResponse } from 'next/server';
import { resetLinkClicks } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Ruxsat berilmagan' }, { status: 401 });
  }

  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: 'ID talab qilinadi' }, { status: 400 });
    }

    const updated = await resetLinkClicks(id);
    if (!updated) {
      return NextResponse.json({ error: 'Havola topilmadi' }, { status: 404 });
    }

    return NextResponse.json({ success: true, link: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Kliklarni tozalashda xatolik' }, { status: 500 });
  }
}
