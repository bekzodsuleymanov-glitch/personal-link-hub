import { NextResponse } from 'next/server';
import { getDatabase, addLink, updateLink, deleteLink, reorderLinks } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await getDatabase();
  const sorted = [...db.links].sort((a, b) => (a.order || 0) - (b.order || 0));
  return NextResponse.json({ links: sorted });
}

export async function POST(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Ruxsat berilmagan' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, url, category, icon, featured, active, order } = body;

    if (!title || !url) {
      return NextResponse.json({ error: 'Sarlavha va URL talab qilinadi' }, { status: 400 });
    }

    const newLink = await addLink({
      title,
      url,
      category: category || 'Umumiy',
      icon: icon || 'Globe',
      featured: Boolean(featured),
      active: active !== undefined ? Boolean(active) : true,
      order: typeof order === 'number' ? order : undefined as any,
    });

    return NextResponse.json({ success: true, link: newLink });
  } catch (error) {
    return NextResponse.json({ error: 'Havola qo‘shishda xatolik' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Ruxsat berilmagan' }, { status: 401 });
  }

  try {
    const body = await request.json();

    // Reorder so'rovi tekshiruvi: { reorderIds: string[] }
    if (body.reorderIds && Array.isArray(body.reorderIds)) {
      const updated = await reorderLinks(body.reorderIds);
      return NextResponse.json({ success: true, links: updated });
    }

    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Havola ID si talab qilinadi' }, { status: 400 });
    }

    const updated = await updateLink(id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Havola topilmadi' }, { status: 404 });
    }

    return NextResponse.json({ success: true, link: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Havolani yangilashda xatolik' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Ruxsat berilmagan' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Havola ID si talab qilinadi' }, { status: 400 });
    }

    const deleted = await deleteLink(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Havola topilmadi yoki o‘chirilmadi' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Havola o‘chirildi' });
  } catch (error) {
    return NextResponse.json({ error: 'Havolani o‘chirishda xatolik' }, { status: 500 });
  }
}
