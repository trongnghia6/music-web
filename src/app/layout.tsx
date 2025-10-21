import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import './globals.css'
import SupabaseProvider from '@/providers/SupabaseProvider'
import { UserProvider } from '@/providers/UserProvider'
import ModalProvider from '@/providers/ModalProvider'
import { ThemeProvider } from '@/providers/ThemeProvider'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Player from '@/components/Player'

const font = Figtree({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Music Web',
  description: 'Nghe nhạc online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={`${font.className} h-full bg-background text-foreground antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SupabaseProvider>
            <UserProvider>
              <ModalProvider />
              <div className="min-h-screen">
                <Header />
                <div className="pt-16">
                  <Sidebar>
                    {children}
                  </Sidebar>
                </div>
                <Player className="fixed bottom-0 left-0 right-0" />
              </div>
            </UserProvider>
          </SupabaseProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}