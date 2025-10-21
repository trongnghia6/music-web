import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MediaCard } from '@/components/ui/media-card'
import { SectionHeader } from '@/components/ui/section-header'
import { getNewReleases, getFeaturedPlaylists, getHeroImage } from '@/services/deezer'

async function getHomePageData() {
  const [playlists, releases, heroImage] = await Promise.all([
    getFeaturedPlaylists(),
    getNewReleases(),
    getHeroImage(),
  ]);

  return {
    playlists: playlists.slice(0, 4),
    releases: releases.slice(0, 6),
    heroImage
  };
}

export default async function Home() {
  const { playlists, releases, heroImage } = await getHomePageData();
  
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[500px] -mx-6 -mt-6">
        <Image
          src={heroImage || '/images/hero-bg.jpg'}
          alt="Hero background"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 max-w-2xl">
              Khám phá thế giới âm nhạc của bạn
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl">
              Hàng triệu bài hát, playlist và podcast. Tất cả đều có ở đây.
            </p>
            <Button size="lg" className="font-semibold">
              Bắt đầu nghe
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Playlists */}
      <section>
        <SectionHeader
          title="Playlist Nổi bật"
          description="Được tuyển chọn dành riêng cho bạn"
          action={
            <Button variant="ghost" asChild>
              <Link href="/playlists">Xem tất cả</Link>
            </Button>
          }
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <MediaCard
              key={playlist.id}
              title={playlist.title}
              description={`${playlist.nb_tracks} bài hát`}
              imageUrl={playlist.picture_big}
            />
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section>
        <SectionHeader
          title="Phát hành mới"
          description="Những album mới nhất"
          action={
            <Button variant="ghost" asChild>
              <Link href="/new-releases">Xem tất cả</Link>
            </Button>
          }
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {releases.map((release) => (
            <MediaCard
              key={release.id}
              title={release.title}
              description={release.artist.name}
              imageUrl={release.cover_big}
              aspectRatio="square"
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="pb-8">
        <SectionHeader
          title="Thể loại"
          description="Khám phá âm nhạc theo sở thích của bạn"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['Pop', 'Rock', 'Hip Hop', 'R&B', 'EDM', 'Jazz'].map((genre) => (
            <Link
              key={genre}
              href={`/genre/${genre.toLowerCase()}`}
              className="relative aspect-square rounded-lg overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/40 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-semibold text-white">{genre}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
