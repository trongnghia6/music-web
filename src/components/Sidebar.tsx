'use client'

import React from 'react' // Import React
import { usePathname } from 'next/navigation'
import { useMemo } from 'react'
import Link from 'next/link'
import { Home, Search, Library, Plus, Heart } from 'lucide-react'
import { useUser } from '@/providers/UserProvider'
import { useAuthModal } from '@/hooks/useModal'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

// Component của bạn đã nhận 'children' đúng rồi
const Sidebar = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()
  const authModal = useAuthModal()
  const { user } = useUser()

  const routes = useMemo(
    () => [
      // ... (code routes của bạn)
      {
        icon: Home,
        label: 'Trang chủ',
        active: pathname === '/',
        href: '/',
      },
      {
        icon: Search,
        label: 'Tìm kiếm',
        active: pathname === '/search',
        href: '/search',
      },
      {
        icon: Library,
        label: 'Thư viện',
        active: pathname === '/library',
        href: '/library',
      },
    ],
    [pathname]
  )

  const playlists = useMemo(
    () => [
      // ... (code playlists của bạn)
      {
        id: '1',
        name: 'Nhạc yêu thích',
        icon: Heart,
      },
    ],
    []
  )

  return (
    // <--- SỬA ĐỔI QUAN TRỌNG:
    // Đây là div gốc MỚI, nó chứa CẢ HAI CỘT
    // Chiều cao 100% trừ đi 80px của Player
    <div className="flex h-[calc(100%-80px)]">
      
      {/* CỘT 1: SIDEBAR (Code gốc của bạn) */}
      <div className="hidden lg:flex flex-col gap-y-2 h-full w-[300px] p-2">
        <div className="flex flex-col gap-y-2 flex-1 h-full">
          <Card className="p-4">
            <div className="space-y-4">
              {routes.map((item) => (
                <Link key={item.label} href={item.href}>
                  <Button
                    variant={item.active ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full justify-start gap-x-4',
                      item.active && 'bg-muted'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </div>
          </Card>

          <Card className="flex-1 p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-x-2">
                <Library className="h-5 w-5" />
                <p className="font-medium">Playlist của bạn</p>
              </div>
              <Button variant="ghost" size="icon">
                <Plus className="h-5 w-5" />
              </Button>
            </div>
            <ScrollArea className="h-[calc(100vh-400px)]">
              <div className="space-y-2">
                {playlists.map((playlist) => (
                  <Button
                    key={playlist.id}
                    variant="ghost"
                    className="w-full justify-start gap-x-4"
                  >
                    <playlist.icon className="h-5 w-5" />
                    {playlist.name}
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {!user && (
          <Card className="p-4">
            <Button onClick={authModal.open} className="w-full">
              Đăng nhập để tạo playlist
            </Button>
          </Card>
        )}
      </div>

      {/* CỘT 2: NỘI DUNG CHÍNH (Children) */}
      {/* <--- PHẦN THÊM VÀO */}
      <main className="flex-1 h-full overflow-y-auto p-2">
        <div className="bg-neutral-900 rounded-lg h-full w-full overflow-hidden overflow-y-auto p-6">
          {children}
        </div>
      </main>
      
    </div>
  )
}

export default Sidebar