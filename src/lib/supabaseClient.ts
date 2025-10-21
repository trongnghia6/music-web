import { createClientComponentClient as createClient, createServerComponentClient as createServer } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { Database } from '@/types/supabase'

// Dùng trong Client Components (Client-side)
export const createClientComponentClient = () => {
  return createClient<Database>()
}

// Dùng trong Server Components (Server Actions, Route Handlers, Server-side)
export const createServerComponentClient = async () => {
  return createServer<Database>({ cookies })
}
