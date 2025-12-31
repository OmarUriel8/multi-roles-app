import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { checkPermission } from './lib';
import { auth } from './auth';

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// Rutas públicas
	if (pathname === '/login' || pathname === '/unauthorized') {
		return NextResponse.next();
	}

	const session = await auth();

	if (!session?.user) {
		return NextResponse.redirect(new URL('/auth/login', request.url));
	}

	const hasAccess = await checkPermission(pathname, undefined);

	if (!hasAccess) {
		return NextResponse.redirect(new URL('/unauthorized', request.url));
	}

	return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
	matcher: [
		'/home/:path*',
		'/contactos/:path*',
		'/sobre-nosotros/:path*',
		'/admin/:path*',
	],
};
