import LoginForm from '@/components/auth/LoginForm'
import Image from 'next/image'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex md:flex-row flex-col bg-black">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <Link href="/" className="inline-block mb-8">
            <h1 className="text-3xl font-bold text-white">Music Web</h1>
          </Link>
          <LoginForm />
        </div>
      </div>

      {/* Right side - Image */}
      <div className="flex-1 relative hidden md:block">
        <Image
          src="/images/login-bg.jpg"
          alt="Music background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 flex items-center justify-center p-8">
          <blockquote className="max-w-lg">
            <p className="text-3xl font-light text-white italic mb-4">
              "Âm nhạc là ngôn ngữ chung của nhân loại"
            </p>
            <footer className="text-white/80">- Henry Wadsworth Longfellow</footer>
          </blockquote>
        </div>
      </div>
    </div>
  )
}
