export type Project = {
  name: string
  repo: string
  language: string
  summary: string
  detail: string
  code?: string
  measure?: { before: string; after: string; note: string }
}

export const projects: Project[] = [
  {
    name: 'rarn',
    repo: 'https://github.com/Hawakiki/roblox-rarn',
    language: 'TypeScript',
    summary:
      'A package manager for Roblox that installs from the Wally registry without needing Rojo.',
    detail:
      'It resolves module roots, prunes archives and writes link shims at install time, with a real lockfile and a global cache.',
    code: 'rarn add @sleitnick/knit',
    measure: {
      before: '364 files',
      after: '26 installed',
      note: 'five packages, everything else pruned',
    },
  },
  {
    name: 'netweave',
    repo: 'https://github.com/Hawakiki/netweave',
    language: 'Luau',
    summary:
      'A networking library where each channel declares who may send, how often, and what must hold before a handler runs.',
    detail:
      'Leave out a rate limit or an authorization check and the file does not type-check. Schemas are runtime Luau, packed into buffers.',
    code: `equip = nw.command({
\tdata = t.struct({ slot = t.u8(0, 9) }),
\trate = 5,
\tauthorize = nw.all(policy.alive, policy.ownsSlot({ slots = 3 })),
})`,
  },
  {
    name: 'entry-turbo',
    repo: 'https://github.com/Hawakiki/entry-turbo',
    language: 'JavaScript',
    summary:
      'An unofficial Chrome extension that compiles Entry blocks to JavaScript, so heavy projects run much faster.',
    detail:
      'Blocks keep their exact results and timing. The project itself is never modified.',
    measure: {
      before: '143 s',
      after: '8.3 s',
      note: 'time to ready on a public Linux-emulator project',
    },
  },
]
