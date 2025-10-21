'use client'

import usePlayer from '@/hooks/usePlayer'
import useLoadSongUrl from '@/hooks/useLoadSongUrl'
import { Song } from '@/lib/types'
import { useEffect, useState } from 'react'
import ReactPlayer from 'react-player'

// 🧩 Bổ sung interface để nhận className (và cả các prop HTML khác)
interface PlayerProps extends React.HTMLAttributes<HTMLDivElement> {}

const Player: React.FC<PlayerProps> = ({ className, ...props }) => {
  const player = usePlayer()
  const [song, setSong] = useState<Song | undefined>(() => player.activeSong)

  if (!player.activeId || !player.activeSong) {
    return null
  }

  const songUrl = '' // tạm thời

  return (
    <div
      className={`fixed bottom-0 bg-black w-full py-2 h-[80px] px-4 text-white ${className || ''}`}
      {...props}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-4">
          <div>
            <p className="font-medium">{player.activeSong.title}</p>
            <p className="text-sm text-neutral-400">{player.activeSong.artist}</p>
          </div>
        </div>
        <div className="w-1/2">
          <p>Player Controls (ReactPlayer sẽ ở đây)</p>
        </div>
        <div>
          <p>Volume</p>
        </div>
      </div>
    </div>
  )
}

export default Player
