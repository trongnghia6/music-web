import Player from '@/components/Player'
import Sidebar from '@/components/Sidebar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full">
      {/* Sidebar chiếm 1 phần bên trái */}
      <main className="h-full">
        <Sidebar>{children}</Sidebar>
      </main>
      
      {/* Player nằm cố định bên dưới */}
      <Player />
    </div>
  )
}