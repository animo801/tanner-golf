'use client'

import { useState } from 'react'
import type { Player, PlayerBiosPage } from '@/content/types'
import PlayerBioModal from './PlayerBioModal'
import Photo from './Photo'

export default function PlayerRoster({ players, labels }: { players: Player[]; labels: PlayerBiosPage['labels'] }) {
  const [openPlayer, setOpenPlayer] = useState<Player | null>(null)

  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-2 gap-y-3 md:grid-cols-4">
        {players.map((player) => (
          <li key={player.name}>
            <PlayerCard player={player} onOpen={() => setOpenPlayer(player)} />
          </li>
        ))}
      </ul>

      {openPlayer && <PlayerBioModal player={openPlayer} labels={labels} onClose={() => setOpenPlayer(null)} />}
    </div>
  )
}

function PlayerCard({ player, onOpen }: { player: Player; onOpen: () => void }) {
  const hasBio = Boolean(player.bio?.length)
  const card = (
    <>
      <span className="relative block aspect-[3/4] overflow-hidden bg-[#d9d9d9]">
        <Photo
          image={player.photo}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </span>
      <span className="flex items-center justify-between gap-2">
        <span className="truncate text-[16px] leading-[36px] text-black lg:text-[20px] lg:leading-[48px]">{player.name}</span>
        {hasBio && <img src="/images/info.svg" alt="" width={16} height={16} className="size-4 shrink-0 lg:size-5" />}
      </span>
    </>
  )
  return hasBio ? (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="group block w-full cursor-pointer text-left">
      {card}
    </button>
  ) : (
    card
  )
}
