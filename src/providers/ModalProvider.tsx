'use client'

import AuthModal from '@/components/AuthModal'
import { useEffect, useState } from 'react'

// Component này đảm bảo Modal chỉ được render ở Client-side
const ModalProvider = () => {
  const [isMounted, setIsMounted] = useState(false)

  // Ngăn lỗi Hydration
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <>
      <AuthModal />
      {/* Thêm các modal khác ở đây (vd: UploadModal) */}
    </>
  )
}

export default ModalProvider