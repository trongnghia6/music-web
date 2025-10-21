import { createServerComponentClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  try {
    // Create authenticated Supabase Client
    const supabase = await createServerComponentClient()

    // Refresh session if expired - required for Server Components
    await supabase.auth.getSession()

    return response
  } catch (e) {
    // If there is no session, redirect to login page
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*']
}
