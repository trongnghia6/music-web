/** @type {import('next').NextConfig} */

// Lấy tên project ID từ URL Supabase của bạn (vd: abcdefg.supabase.co)
// Tên miền ảnh sẽ là: abcdefg.supabase.co
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
if (!supabaseUrl) {
  throw new Error('NEXT_PUBLIC_SUPABASE_URL environment variable is required')
}
const supabaseHostname = new URL(supabaseUrl).hostname

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: supabaseHostname,
        port: '',
        pathname: '/storage/v1/object/public/images/**', // Chỉ cho phép từ bucket 'images'
      },
      {
        protocol: 'https',
        hostname: 'cdn-images.dzcdn.net',
        port: '',
        pathname: '/**', // Cho phép ảnh từ Deezer
      },
    ],
  },
}

module.exports = nextConfig
