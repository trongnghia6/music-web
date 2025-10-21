'use client'

import { useState } from 'react'
import { DeezerService, type DeezerTrack } from '@/services/deezer'
import { FaPlay, FaPause, FaSearch } from 'react-icons/fa'

export default function MusicSearch() {
  const [query, setQuery] = useState('')
  const [tracks, setTracks] = useState<DeezerTrack[]>([])
  const [loading, setLoading] = useState(false)
  const [currentTrack, setCurrentTrack] = useState<{ audio: HTMLAudioElement; track: DeezerTrack } | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return

    setLoading(true)
    try {
      const result = await DeezerService.searchTracks(query)
      setTracks(result.data)
    } catch (error) {
      console.error('Error searching tracks:', error)
    } finally {
      setLoading(false)
    }
  }

  const togglePlay = (track: DeezerTrack) => {
    if (currentTrack?.track.id === track.id) {
      // Toggle same track
      if (isPlaying) {
        currentTrack.audio.pause()
      } else {
        currentTrack.audio.play()
      }
      setIsPlaying(!isPlaying)
    } else {
      // Play new track
      if (currentTrack) {
        currentTrack.audio.pause()
      }
      const audio = new Audio(track.preview)
      audio.addEventListener('ended', () => setIsPlaying(false))
      audio.play()
      setCurrentTrack({ audio, track })
      setIsPlaying(true)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex gap-4 mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Search for songs..."
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <FaSearch />
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tracks.map((track) => (
          <div
            key={track.id}
            className="p-4 border rounded-lg hover:shadow-lg transition-shadow bg-white dark:bg-gray-800"
          >
            <img
              src={track.album.cover}
              alt={track.album.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold text-lg mb-1 truncate">{track.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{track.artist.name}</p>
            <button
              onClick={() => togglePlay(track)}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              {currentTrack?.track.id === track.id && isPlaying ? <FaPause /> : <FaPlay />}
              {currentTrack?.track.id === track.id && isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>
        ))}
      </div>

      {tracks.length === 0 && !loading && (
        <div className="text-center text-gray-600 dark:text-gray-400 mt-8">
          No tracks found. Try searching for something!
        </div>
      )}
    </div>
  )
}
