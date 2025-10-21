'use client'

import { useSupabaseClient } from '@supabase/auth-helpers-react'
import { useRouter } from 'next/navigation'
import { useAuthModal } from '@/hooks/useModal'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGoogle } from 'react-icons/fa'

const AuthModal = () => {
  const supabaseClient = useSupabaseClient()
  const router = useRouter()
  const { isOpen, close } = useAuthModal()

  const handleGoogleLogin = async () => {
    await supabaseClient.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="bg-neutral-800 p-8 rounded-lg w-[400px] text-white relative"
          >
            <button onClick={close} className="absolute top-4 right-4 text-neutral-400">&times;</button>
            <h1 className="text-2xl font-bold text-center mb-6">Đăng nhập</h1>
            <button
              onClick={handleGoogleLogin}
              className="w-full bg-white text-black p-3 rounded-full flex items-center justify-center gap-x-2 font-medium"
            >
              <FaGoogle />
              Đăng nhập với Google
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default AuthModal