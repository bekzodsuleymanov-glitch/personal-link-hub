import { NextResponse } from 'next/server';
import { getDatabase, updateProfile } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await getDatabase();
  return NextResponse.json({ profile: db.profile });
}

export async function PUT(request: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Ruxsat berilmagan' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, bio, avatarUrl, socials } = body;

    if (!name) {
      return NextResponse.json({ error: 'Ism talab qilinadi' }, { status: 400 });
    }

    const updated = await updateProfile({
      name,
      bio: bio || '',
      avatarUrl: avatarUrl || '',
      socials: socials || {},
    });

    return NextResponse.json({ success: true, profile: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Profilni yangilashda xatolik' }, { status: 500 });
  }
}
