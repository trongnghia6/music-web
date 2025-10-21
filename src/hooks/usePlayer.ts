import { create } from 'zustand'
import { Song } from '@/lib/types'

interface PlayerStore {
  ids: string[]
  activeId?: string
  activeSong?: Song
  setSong: (song: Song, ids: string[]) => void
  setId: (id: string) => void
  setIds: (ids: string[]) => void
  reset: () => void
}

const usePlayer = create<PlayerStore>((set) => ({
  ids: [],
  activeId: undefined,
  activeSong: undefined,
  setSong: (song: Song, ids: string[]) => set({ activeSong: song, activeId: song.id, ids: ids }),
  setId: (id: string) => set({ activeId: id }),
  setIds: (ids: string[]) => set({ ids }),
  reset: () => set({ ids: [], activeId: undefined, activeSong: undefined }),
}))

export default usePlayer