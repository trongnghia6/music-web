import { useSupabaseClient } from '@supabase/auth-helpers-react'
import { Song } from '@/lib/types'

const useLoadSongUrl = (song: Song) => {
  const supabaseClient = useSupabaseClient()

  if (!song) {
    return ''
  }

  // Lấy public URL từ Supabase Storage
  const { data: songData } = supabaseClient.storage
    .from('songs') // Tên bucket của bạn
    .getPublicUrl(song.song_path)

  return songData.publicUrl
}

export default useLoadSongUrl