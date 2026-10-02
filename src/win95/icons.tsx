// 16x16 pixel-art icons. Each colour becomes one SVG path, so the art scales
// evenly at any size or display scaling (no seams, no uneven pixel snapping).

type IconProps = { size?: number }

const palette: Record<string, string> = {
  k: '#000000',
  w: '#ffffff',
  g: '#c0c0c0',
  d: '#808080',
  t: '#008080',
  n: '#000080',
  b: '#1a5fd0',
  G: '#2ea02e',
  y: '#f2d55c',
  l: '#fff4b0',
  o: '#a8841c',
}

function toPaths(rows: string[]) {
  const byColor = new Map<string, string>()
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const c = row[x]
      let run = 1
      while (row[x + run] === c) run++
      if (c !== '.') {
        byColor.set(c, (byColor.get(c) ?? '') + `M${x} ${y}h${run}v1h-${run}z`)
      }
      x += run
    }
  })
  return [...byColor].map(([c, d]) => ({ fill: palette[c], d }))
}

function PixelIcon({ art, size = 32 }: IconProps & { art: ReturnType<typeof toPaths> }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      {art.map((p) => (
        <path key={p.fill} fill={p.fill} d={p.d} />
      ))}
    </svg>
  )
}

export function ComputerIcon(props: IconProps) {
  return <PixelIcon art={computerArt} {...props} />
}

export function FolderIcon(props: IconProps) {
  return <PixelIcon art={folderArt} {...props} />
}

export function MailIcon(props: IconProps) {
  return <PixelIcon art={mailArt} {...props} />
}

export function GlobeIcon(props: IconProps) {
  return <PixelIcon art={globeArt} {...props} />
}

export function PowerIcon(props: IconProps) {
  return <PixelIcon art={powerArt} {...props} />
}

export function SpeakerIcon(props: IconProps) {
  return <PixelIcon art={speakerArt} {...props} />
}

export function FileIcon(props: IconProps) {
  return <PixelIcon art={fileArt} {...props} />
}

const computerArt = toPaths([
  '................',
  '.kkkkkkkkkkkkkk.',
  '.kwwwwwwwwwwwdk.',
  '.kwkkkkkkkkkkdk.',
  '.kwkttttttttkdk.',
  '.kwktwwwwtttkdk.',
  '.kwkttttttttkdk.',
  '.kwkttttttttkdk.',
  '.kwkttttttttkdk.',
  '.kwkkkkkkkkkkdk.',
  '.kwggggggggggdk.',
  '.kddddddddddddk.',
  '.kkkkkkkkkkkkkk.',
  '......kddk......',
  '...kwwwwwwwwk...',
  '...kkkkkkkkkk...',
])

const folderArt = toPaths([
  '................',
  '................',
  '..kkkkk.........',
  '.kyyyyyk........',
  '.kyyyyyykkkkkkk.',
  '.kylllllllllllk.',
  '.klyyyyyyyyyyok.',
  '.klyyyyyyyyyyok.',
  '.klyyyyyyyyyyok.',
  '.klyyyyyyyyyyok.',
  '.klyyyyyyyyyyok.',
  '.klyyyyyyyyyyok.',
  '.klyyyyyyyyyyok.',
  '.kooooooooooook.',
  '.kkkkkkkkkkkkkk.',
  '................',
])

const mailArt = toPaths([
  '................',
  '................',
  '................',
  'kkkkkkkkkkkkkkkk',
  'kkwwwwwwwwwwwwkk',
  'kwkwwwwwwwwwwkwk',
  'kwwkwwwwwwwwkwwk',
  'kwwwkwwwwwwkwwwk',
  'kwwwwkwwwwkwwwwk',
  'kwwwwwkwwkwwwwwk',
  'kwwwwwwkkwwwwwwk',
  'kwwwwwwwwwwwwwwk',
  'kgggggggggggggdk',
  'kkkkkkkkkkkkkkkk',
  '................',
  '................',
])

const globeArt = toPaths([
  '.....kkkkkk.....',
  '...kkbbbbbbkk...',
  '..kbbGGGbbbbbk..',
  '.kbbGGGGGbbbbbk.',
  '.kbGGGGGbbbGGbk.',
  'kbbGGGGbbbGGGGbk',
  'kbbbGGGbbbbGGGbk',
  'kbbbbGGbbbbbGbbk',
  'kbbbbbGbbbbbbbbk',
  'kbbbbbbbbGGbbbbk',
  'kbbbbbbbGGGGbbbk',
  '.kbbbbbbGGGGbbk.',
  '.kbbbbbbbGGbbbk.',
  '..kbbbbbbbbbbk..',
  '...kkbbbbbbkk...',
  '.....kkkkkk.....',
])

const powerArt = toPaths([
  '................',
  '.kkkkkkkkkkkkkk.',
  '.kwwwwwwwwwwwdk.',
  '.kwkkkkkkkkkkdk.',
  '.kwknnnnnnnnkdk.',
  '.kwknnnnnnnnkdk.',
  '.kwknnnnnnnnkdk.',
  '.kwknnnnnnnnkdk.',
  '.kwknnnnnnnnkdk.',
  '.kwkkkkkkkkkkdk.',
  '.kwggggggggggdk.',
  '.kddddddddddddk.',
  '.kkkkkkkkkkkkkk.',
  '......kddk......',
  '...kwwwwwwwwk...',
  '...kkkkkkkkkk...',
])

const speakerArt = toPaths([
  '................',
  '................',
  '......k.........',
  '.....kk.....k...',
  '....kwk..k...k..',
  'kkkkwwk...k..k..',
  'kwwwwwk.k..k..k.',
  'kwgggwk..k.k..k.',
  'kwgggwk..k.k..k.',
  'kdddddk.k..k..k.',
  'kkkkddk...k..k..',
  '....kdk..k...k..',
  '.....kk.....k...',
  '......k.........',
  '................',
  '................',
])

const fileArt = toPaths([
  '..kkkkkkkkk.....',
  '..kwwwwwwwkk....',
  '..kwwwwwwwkwk...',
  '..kwwwwwwwkkkk..',
  '..kwwwwwwwwwwk..',
  '..kwnnnnnnnwwk..',
  '..kwwwwwwwwwwk..',
  '..kwnnnnnnnnwk..',
  '..kwwwwwwwwwwk..',
  '..kwnnnnnwwwwk..',
  '..kwwwwwwwwwwk..',
  '..kwnnnnnnnwwk..',
  '..kwwwwwwwwwwk..',
  '..kwwwwwwwwwwk..',
  '..kkkkkkkkkkkk..',
  '................',
])
