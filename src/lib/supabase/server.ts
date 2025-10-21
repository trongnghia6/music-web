import { createServerComponentClient as createServer } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { Database } from '@/types/supabase'

// Dùng trong Server Components (Server Actions, Route Handlers, Server-side)
export const createServerComponentClient = async () => {
  const cookieStore = cookies()
  return createServer<Database>({ cookies: () => cookieStore })
}