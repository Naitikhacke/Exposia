import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const secretKey = process.env.SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

async function decrypt(session: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(session, encodedKey, {
            algorithms: ['HS256'],
        })
        return payload
    } catch (error) {
        return null
    }
}

export async function middleware(request: NextRequest) {
    const sessionCookie = request.cookies.get('session')?.value
    const session = await decrypt(sessionCookie)

    // Check for protected routes
    if (request.nextUrl.pathname.startsWith('/creator/dashboard')) {
        if (!session?.userId) {
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/creator/dashboard/:path*'],
}
