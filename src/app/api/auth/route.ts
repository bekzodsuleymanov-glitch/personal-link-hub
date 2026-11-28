import { NextResponse } from 'next/server';
import { verifyPassword, getSessionCookieOptions, getLogoutCookieOptions, isAuthenticated } from '@/lib/auth';

export async function GET() {
  const authed = await isAuthenticated();
  return NextResponse.json({ authenticated: authed });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { password } = body;

    if (!password) {
      return NextResponse.json({ error: 'Parol kiritilmadi' }, { status: 400 });
    }

    if (!verifyPassword(password)) {
      return NextResponse.json({ error: 'Noto‘g‘ri parol!' }, { status: 401 });
    }

    const response = NextResponse.json({ success: true, message: 'Muvaffaqiyatli kirildi' });
    const cookieOpts = getSessionCookieOptions();
    response.cookies.set(cookieOpts.name, cookieOpts.value, cookieOpts);

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Server xatosi' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Tizimdan chiqildi' });
  const cookieOpts = getLogoutCookieOptions();
  response.cookies.set(cookieOpts.name, cookieOpts.value, cookieOpts);
  return response;
}
