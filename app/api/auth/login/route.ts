import { NextResponse, type NextRequest } from 'next/server';

function safeRedirectPath(pathname: FormDataEntryValue | null) {
  if (typeof pathname !== 'string' || !pathname.startsWith('/')) {
    return '/';
  }

  return pathname;
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const from = safeRedirectPath(formData.get('from'));
  const response = NextResponse.redirect(new URL(from, request.url));

  response.cookies.set('auth-token', 'fake-token-value', {
    httpOnly: true,
    secure: false,
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });

  return response;
}