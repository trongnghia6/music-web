import { createClientComponentClient as createClient, createServerComponentClient as createServer } from '@supabase/auth-helpers-nextjs'
import { Database } from '@/types/supabase'

// Dùng trong Client Components (Client-side)
export const createClientComponentClient = () => {
  return createClient<Database>()
}