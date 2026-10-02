import { useCallback, useEffect, useState } from 'react'
import Desktop from './Desktop'
import { ComputerIcon } from './icons'

type Power = 'booting' | 'on' | 'off'

const BOOTED_KEY = 'hawakiki95.booted'

const bootLines = [
  'Hawakiki BIOS v95.10',
  'Copyright (C) 2026 Hawakiki',
  '',
  'Memory Test : 65536K OK',
  '',
  'Primary Drive   ... LUAU-LSP',
  'Secondary Drive ... None (Rojo not required)',
  '',
  'Starting Hawakiki 95...',
]

// Boot once per browser session; never for people who asked for less motion.
function shouldBoot() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(BOOTED_KEY) === null
  } catch {
    return true
  }
}

function markBooted() {
  try {
    sessionStorage.setItem(BOOTED_KEY, '1')
  } catch {
    // storage blocked: the boot screen just shows again next time
  }
}

function Computer() {
  const [power, setPower] = useState<Power>(() => (shouldBoot() ? 'booting' : 'on'))
  const [session, setSession] = useState(0)

  const boot = useCallback(() => {
    setSession((s) => s + 1)
    setPower('booting')
  }, [])

  const finishBoot = useCallback(() => {
    markBooted()
    setPower('on')
  }, [])

  const shutDown = useCallback(
    (restart: boolean) => (restart ? boot() : setPower('off')),
    [boot],
  )

  return (
    <>
      {power !== 'off' && (
        <Desktop key={session} ready={power === 'on'} onShutDown={shutDown} />
      )}
      {power === 'booting' && <Boot onDone={finishBoot} />}
      {power === 'off' && <PowerOff onPowerOn={boot} />}
    </>
  )
}

function Boot({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (shown < bootLines.length) {
      const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 250 : 150)
      return () => clearTimeout(id)
    }
    const id = setTimeout(onDone, 700)
    return () => clearTimeout(id)
  }, [shown, onDone])

  useEffect(() => {
    window.addEventListener('keydown', onDone)
    return () => window.removeEventListener('keydown', onDone)
  }, [onDone])

  return (
    // Skips on click rather than pointerdown, so the click can't land on the desktop beneath
    <div className="boot" role="status" aria-label="Starting Hawakiki 95" onClick={onDone}>
      <div className="boot-logo">
        <ComputerIcon size={64} />
      </div>
      <pre className="boot-lines">
        {bootLines.slice(0, shown).join('\n')}
        <span className="boot-cursor">_</span>
      </pre>
      <p className="boot-hint">Press any key to skip</p>
    </div>
  )
}

function PowerOff({ onPowerOn }: { onPowerOn: () => void }) {
  return (
    <button className="power-off" autoFocus onClick={onPowerOn}>
      <span className="power-off-text">
        It&apos;s now safe to turn off
        <br />
        your computer.
      </span>
      <span className="power-off-hint">Click anywhere to start again</span>
    </button>
  )
}

export default Computer
