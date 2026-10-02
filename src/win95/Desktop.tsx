import { useEffect, useRef, useState } from 'react'
import type { ComponentType, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { projects } from '../projects'
import { useRepoStats } from './github'
import {
  ComputerIcon,
  FileIcon,
  FolderIcon,
  GlobeIcon,
  MailIcon,
  PowerIcon,
  SpeakerIcon,
} from './icons'

type WindowId = 'about' | 'explorer' | 'mail'

type WindowState = {
  open: boolean
  minimized: boolean
  maximized: boolean
  x: number
  y: number
  z: number
}

const titles: Record<WindowId, string> = {
  about: 'System Properties',
  explorer: 'Exploring - Projects',
  mail: 'Contact',
}

const windowIcons: Record<WindowId, ComponentType<{ size?: number }>> = {
  about: ComputerIcon,
  explorer: FolderIcon,
  mail: MailIcon,
}

const widths: Record<WindowId, number> = {
  about: 440,
  explorer: 680,
  mail: 420,
}

// About sits beside the desktop icons; Explorer goes to its right when the
// screen is wide enough, otherwise below it.
function initialWindows(): Record<WindowId, WindowState> {
  const base = { minimized: false, maximized: false }
  const vw = window.innerWidth
  const sideBySide = vw >= 120 + widths.about + 24 + widths.explorer
  return {
    about: { ...base, open: true, x: 120, y: 24, z: 1 },
    explorer: {
      ...base,
      open: true,
      x: sideBySide ? 120 + widths.about + 24 : Math.max(120, vw - widths.explorer - 24),
      y: sideBySide ? 64 : 340,
      z: 2,
    },
    mail: { ...base, open: false, x: 200, y: 120, z: 0 },
  }
}

const GITHUB = 'https://github.com/Hawakiki'

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])
  return {
    time: now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    date: now.toLocaleDateString([], { dateStyle: 'full' }),
  }
}

function Desktop({
  ready,
  onShutDown,
}: {
  ready: boolean
  onShutDown: (restart: boolean) => void
}) {
  const [windows, setWindows] = useState(initialWindows)
  const [startOpen, setStartOpen] = useState(false)
  const [startUsed, setStartUsed] = useState(false)
  const [hangul, setHangul] = useState(true)
  const [shutdownOpen, setShutdownOpen] = useState(false)
  const [restart, setRestart] = useState(false)
  const stats = useRepoStats()
  const [selected, setSelected] = useState(projects[0].name)
  const clock = useClock()
  const topZ = Math.max(...Object.values(windows).map((w) => w.z))
  const active = (Object.keys(windows) as WindowId[]).find(
    (id) => windows[id].open && !windows[id].minimized && windows[id].z === topZ,
  )

  const patch = (id: WindowId, next: Partial<WindowState>) =>
    setWindows((ws) => ({ ...ws, [id]: { ...ws[id], ...next } }))

  const focus = (id: WindowId) =>
    setWindows((ws) => {
      const z = Math.max(...Object.values(ws).map((w) => w.z)) + 1
      return { ...ws, [id]: { ...ws[id], open: true, minimized: false, z } }
    })

  const launch = (id: WindowId) => {
    setStartOpen(false)
    focus(id)
  }

  const project = projects.find((p) => p.name === selected) ?? projects[0]
  const stat = stats?.[project.repo.split('/').pop() ?? '']
  const explorerStatus = [`${projects.length} object(s)`, project.language]
  if (stat && stat.stars > 0) {
    explorerStatus.push(`${stat.stars} ${stat.stars === 1 ? 'star' : 'stars'}`)
  }
  if (stat) {
    explorerStatus.push(`Last push ${new Date(stat.pushedAt).toLocaleDateString()}`)
  }

  const closeShutdown = () => {
    setShutdownOpen(false)
    setRestart(false)
  }

  return (
    <div className="desktop" onPointerDown={() => setStartOpen(false)}>
      <ul className="icons">
        <DesktopIcon label="Hawakiki" onOpen={() => launch('about')}>
          <ComputerIcon size={48} />
        </DesktopIcon>
        <DesktopIcon label="Projects" onOpen={() => launch('explorer')}>
          <FolderIcon size={48} />
        </DesktopIcon>
        <DesktopIcon label="Contact" onOpen={() => launch('mail')}>
          <MailIcon size={48} />
        </DesktopIcon>
        <DesktopIcon label="GitHub" href={GITHUB}>
          <GlobeIcon size={48} />
        </DesktopIcon>
      </ul>

      <Window
        id="about"
        state={windows.about}
        active={active === 'about'}
        onFocus={focus}
        onPatch={patch}
      >
        <div className="window-body about">
          <div className="about-art">
            <ComputerIcon size={64} />
          </div>
          <dl className="about-facts">
            <dt>System:</dt>
            <dd>
              Hawakiki
              <br />
              Roblox and Luau tooling
            </dd>
            <dt>Registered to:</dt>
            <dd>
              Hawakiki
              <br />
              South Korea
            </dd>
            <dt>Languages:</dt>
            <dd>Luau, TypeScript, JavaScript, C, C++</dd>
          </dl>
          <div className="about-actions">
            <button className="default" onClick={() => patch('about', { open: false })}>
              OK
            </button>
          </div>
        </div>
      </Window>

      <Window
        id="explorer"
        state={windows.explorer}
        active={active === 'explorer'}
        onFocus={focus}
        onPatch={patch}
        status={explorerStatus}
      >
        <div className="window-body explorer">
          <ul className="tree-view explorer-tree">
            <li>
              Projects
              <ul>
                {projects.map((p) => (
                  <li key={p.name}>
                    <button
                      className={p.name === selected ? 'tree-item selected' : 'tree-item'}
                      aria-pressed={p.name === selected}
                      onClick={() => setSelected(p.name)}
                    >
                      {p.name}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <div className="explorer-pane">
            <h2 className="pane-title">
              <FileIcon size={32} />
              {project.name}
            </h2>
            <p>{project.summary}</p>
            <p className="pane-muted">{project.detail}</p>
            {project.measure && (
              <p>
                <strong>{project.measure.before}</strong> to{' '}
                <strong>{project.measure.after}</strong>, {project.measure.note}.
              </p>
            )}
            {project.code && (
              <pre className="pane-code">
                <code>{project.code}</code>
              </pre>
            )}
            <p>
              <a href={project.repo}>Open on GitHub</a>
            </p>
          </div>
        </div>
      </Window>

      <Window
        id="mail"
        state={windows.mail}
        active={active === 'mail'}
        onFocus={focus}
        onPatch={patch}
      >
        <div className="window-body mail">
          <div className="field-row-stacked">
            <label htmlFor="mail-to">To:</label>
            <input id="mail-to" type="text" readOnly value="hawakiki@proton.me" />
          </div>
          <p>Usually around 21:00–09:00 UTC on weekdays. Weekends vary.</p>
          <div className="mail-actions">
            <a className="button-link" href="mailto:hawakiki@proton.me">
              Write an email
            </a>
          </div>
        </div>
      </Window>

      <footer className="taskbar" onPointerDown={(e) => e.stopPropagation()}>
        <button
          className={startOpen ? 'start active' : 'start'}
          aria-expanded={startOpen}
          aria-controls="start-menu"
          onClick={() => {
            setStartOpen((o) => !o)
            setStartUsed(true)
          }}
        >
          <ComputerIcon size={20} />
          <b>Start</b>
        </button>
        {ready && !startUsed && (
          <p className="begin-tip" aria-hidden="true">
            Click here to begin
          </p>
        )}
        <div className="tasks">
          {(Object.keys(windows) as WindowId[])
            .filter((id) => windows[id].open)
            .map((id) => {
              const Icon = windowIcons[id]
              return (
                <button
                  key={id}
                  className={id === active ? 'task active' : 'task'}
                  onClick={() =>
                    id === active ? patch(id, { minimized: true }) : focus(id)
                  }
                >
                  <Icon size={16} />
                  <span>{titles[id]}</span>
                </button>
              )
            })}
        </div>
        <div className="tray">
          <button
            className="tray-ime"
            title={hangul ? 'Korean input' : 'English input'}
            onClick={() => setHangul((h) => !h)}
          >
            {hangul ? '한' : 'A'}
          </button>
          <span className="tray-icon" title="Volume">
            <SpeakerIcon size={16} />
          </span>
          <time className="tray-clock" title={clock.date}>
            {clock.time}
          </time>
        </div>

        {startOpen && (
          <nav id="start-menu" className="start-menu window">
            <div className="start-band">
              <span>
                <b>Hawakiki</b>95
              </span>
            </div>
            <ul>
              <li>
                <button onClick={() => launch('explorer')}>
                  <FolderIcon size={32} />
                  Projects
                </button>
              </li>
              <li>
                <button onClick={() => launch('about')}>
                  <ComputerIcon size={32} />
                  System Properties
                </button>
              </li>
              <li>
                <button onClick={() => launch('mail')}>
                  <MailIcon size={32} />
                  Contact
                </button>
              </li>
              <li className="start-sep" role="separator" />
              <li>
                <a href={GITHUB}>
                  <GlobeIcon size={32} />
                  GitHub
                </a>
              </li>
              <li className="start-sep" role="separator" />
              <li>
                <button
                  onClick={() => {
                    setStartOpen(false)
                    setShutdownOpen(true)
                  }}
                >
                  <PowerIcon size={32} />
                  Shut Down...
                </button>
              </li>
            </ul>
          </nav>
        )}
      </footer>

      {shutdownOpen && (
        <div
          className="dim"
          onPointerDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.key === 'Escape' && closeShutdown()}
        >
          <div
            className="window shutdown"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shutdown-title"
          >
            <div className="title-bar">
              <div className="title-bar-text" id="shutdown-title">
                Shut Down Hawakiki 95
              </div>
              <div className="title-bar-controls">
                <button aria-label="Close" onClick={closeShutdown} />
              </div>
            </div>
            <div className="window-body shutdown-body">
              <PowerIcon size={48} />
              <div>
                <p>Are you sure you want to:</p>
                <div className="field-row">
                  <input
                    id="shutdown-off"
                    type="radio"
                    name="shutdown"
                    checked={!restart}
                    onChange={() => setRestart(false)}
                  />
                  <label htmlFor="shutdown-off">Shut down the computer?</label>
                </div>
                <div className="field-row">
                  <input
                    id="shutdown-restart"
                    type="radio"
                    name="shutdown"
                    checked={restart}
                    onChange={() => setRestart(true)}
                  />
                  <label htmlFor="shutdown-restart">Restart the computer?</label>
                </div>
                <div className="shutdown-actions">
                  <button className="default" autoFocus onClick={() => onShutDown(restart)}>
                    Yes
                  </button>
                  <button onClick={closeShutdown}>No</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function DesktopIcon({
  label,
  onOpen,
  href,
  children,
}: {
  label: string
  onOpen?: () => void
  href?: string
  children: ReactNode
}) {
  return (
    <li>
      {href ? (
        <a className="icon" href={href}>
          {children}
          <span>{label}</span>
        </a>
      ) : (
        <button className="icon" onClick={onOpen}>
          {children}
          <span>{label}</span>
        </button>
      )}
    </li>
  )
}

function Window({
  id,
  state,
  active,
  onFocus,
  onPatch,
  status,
  children,
}: {
  id: WindowId
  state: WindowState
  active: boolean
  onFocus: (id: WindowId) => void
  onPatch: (id: WindowId, next: Partial<WindowState>) => void
  status?: string[]
  children: ReactNode
}) {
  const drag = useRef<{ dx: number; dy: number } | null>(null)

  if (!state.open || state.minimized) return null

  const toggleMaximized = () => onPatch(id, { maximized: !state.maximized })

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    if (state.maximized) return
    if (!window.matchMedia('(min-width: 768px)').matches) return
    drag.current = { dx: e.clientX - state.x, dy: e.clientY - state.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    onPatch(id, {
      x: Math.max(0, e.clientX - drag.current.dx),
      y: Math.max(0, e.clientY - drag.current.dy),
    })
  }

  const onUp = () => {
    drag.current = null
  }

  return (
    <section
      className={state.maximized ? 'window app-window maximized' : 'window app-window'}
      style={
        state.maximized
          ? { zIndex: 10 + state.z }
          : { left: state.x, top: state.y, zIndex: 10 + state.z, width: widths[id] }
      }
      aria-labelledby={`${id}-title`}
      onPointerDown={() => onFocus(id)}
    >
      <div
        className={active ? 'title-bar' : 'title-bar inactive'}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onDoubleClick={toggleMaximized}
      >
        <div className="title-bar-text" id={`${id}-title`}>
          {titles[id]}
        </div>
        <div className="title-bar-controls">
          <button aria-label="Minimize" onClick={() => onPatch(id, { minimized: true })} />
          <button
            aria-label={state.maximized ? 'Restore' : 'Maximize'}
            onClick={toggleMaximized}
          />
          <button aria-label="Close" onClick={() => onPatch(id, { open: false })} />
        </div>
      </div>
      {children}
      {status && (
        <div className="status-bar">
          {status.map((s) => (
            <p key={s} className="status-bar-field">
              {s}
            </p>
          ))}
        </div>
      )}
    </section>
  )
}

export default Desktop
