const DEEZER_API_BASE = 'https://api.deezer.com'

export interface DeezerTrack {
  id: number
  title: string
  duration: number
  preview: string
  artist: {
    id: number
    name: string
    picture: string
  }
  album: {
    id: number
    title: string
    cover: string
  }
}

export interface DeezerAlbum {
  id: number
  title: string
  cover: string
  cover_small: string
  cover_medium: string
  cover_big: string
  cover_xl: string
  artist: {
    name: string
  }
}

export interface DeezerPlaylist {
  id: number
  title: string
  picture: string
  picture_small: string
  picture_medium: string
  picture_big: string
  picture_xl: string
  nb_tracks: number
  description?: string
}

export interface DeezerSearchResult {
  data: DeezerTrack[]
  total: number
  next?: string
}

export const getNewReleases = async (): Promise<DeezerAlbum[]> => {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/chart/0/albums`, { next: { revalidate: 3600 } })
    if (!response.ok) {
      throw new Error('Failed to fetch new releases')
    }
    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error('Error fetching new releases:', error)
    return []
  }
}

export const getFeaturedPlaylists = async (): Promise<DeezerPlaylist[]> => {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/chart/0/playlists`, { next: { revalidate: 3600 } })
    if (!response.ok) {
      throw new Error('Failed to fetch featured playlists')
    }
    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error('Error fetching featured playlists:', error)
    return []
  }
}

export const getHeroImage = async (): Promise<string> => {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/editorial/0/releases`, { next: { revalidate: 3600 } })
    if (!response.ok) {
      throw new Error('Failed to fetch hero image')
    }
    const data = await response.json()
    if (data.data && data.data.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.data.length)
      return data.data[randomIndex].cover_xl
    }
    return ''
  } catch (error) {
    console.error('Error fetching hero image:', error)
    return ''
  }
}

export class DeezerService {
  static async searchTracks(query: string): Promise<DeezerSearchResult> {
    try {
      const response = await fetch(
        `${DEEZER_API_BASE}/search?q=${encodeURIComponent(query)}`
      )
      if (!response.ok) {
        throw new Error('Failed to fetch from Deezer API')
      }
      return await response.json()
    } catch (error) {
      console.error('Error searching tracks:', error)
      throw error
    }
  }

  static async getTrack(trackId: number): Promise<DeezerTrack> {
    try {
      const response = await fetch(`${DEEZER_API_BASE}/track/${trackId}`)
      if (!response.ok) {
        throw new Error('Failed to fetch track from Deezer API')
      }
      return await response.json()
    } catch (error) {
      console.error('Error getting track:', error)
      throw error
    }
  }

  static async getArtistTopTracks(artistId: number): Promise<DeezerTrack[]> {
    try {
      const response = await fetch(`${DEEZER_API_BASE}/artist/${artistId}/top`)
      if (!response.ok) {
        throw new Error('Failed to fetch artist top tracks')
      }
      const data = await response.json()
      return data.data
    } catch (error) {
      console.error('Error getting artist top tracks:', error)
      throw error
    }
  }
}
