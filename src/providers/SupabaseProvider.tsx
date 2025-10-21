'use client'

import { createClientComponentClient } from '@/lib/supabase/client'
import { Database } from '@/lib/types_db' // Bạn sẽ cần tạo file này từ Supabase
import { SessionContextProvider } from '@supabase/auth-helpers-react'
import { useState } from 'react'

// LƯU Ý: Chạy lệnh này để tạo types_db.ts
// npx supabase gen types typescript --project-id <your-project-id> > src/lib/types_db.ts

interface SupabaseProviderProps {
  children: React.ReactNode
}

const SupabaseProvider: React.FC<SupabaseProviderProps> = ({ children }) => {
  const [supabaseClient] = useState(() =>
    createClientComponentClient()
  )

  return (
    <SessionContextProvider supabaseClient={supabaseClient}>
      {children}
    </SessionContextProvider>
  )
}

export default SupabaseProvider