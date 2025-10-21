'use client'

import { useSessionContext, useUser as useSupaUser } from '@supabase/auth-helpers-react'
import { User } from '@supabase/supabase-js'
import { createContext, useContext, useEffect, useState } from 'react'

type UserContextType = {
  accessToken: string | null
  user: User | null
  userDetails: any | null // Thay 'any' bằng interface UserDetails của bạn
  isLoading: boolean
}

export const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider: React.FC<{ children: React.ReactNode }> = (props) => {
  const { session, isLoading: isLoadingUser, supabaseClient: supabase } = useSessionContext()
  const user = useSupaUser()
  const accessToken = session?.access_token ?? null
  const [isLoadingData, setIsLoadingData] = useState(false)
  const [userDetails, setUserDetails] = useState<any>(null) // Thay 'any'

  const getUserDetails = () => supabase.from('users').select('*').single()

  useEffect(() => {
    if (user && !isLoadingData && !userDetails) {
      setIsLoadingData(true)
      getUserDetails().then((result) => {
        setUserDetails(result.data)
        setIsLoadingData(false)
      })
    } else if (!user && !isLoadingUser && !isLoadingData) {
      setUserDetails(null)
    }
  }, [user, isLoadingUser])

  const value = {
    accessToken,
    user,
    userDetails,
    isLoading: isLoadingUser || isLoadingData,
  }

  return <UserContext.Provider value={value} {...props} />
}

// Hook để dùng
export const useUser = () => {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}