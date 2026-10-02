import { projects } from './projects'

function App() {
  return (
    <main className="tree">
      <header className="root">
        <h1 className="name">Hawakiki</h1>
        <p className="intro">
          I build tooling for Roblox and Luau: a package manager, a networking
          library, and a compiler for Entry projects. Based in South Korea.
        </p>
      </header>

      <section className="group" aria-labelledby="projects">
        <h2 id="projects" className="group-name">
          Projects
        </h2>
        <ul className="branch">
          {projects.map((p) => (
            <li key={p.name} className="node">
              <h3 className="node-name">
                <a href={p.repo}>{p.name}</a>
              </h3>
              <p className="node-lang">{p.language}</p>
              <p className="node-summary">{p.summary}</p>
              <p className="node-detail">{p.detail}</p>
              {p.measure && (
                <p className="measure">
                  <span className="measure-value">{p.measure.before}</span> to{' '}
                  <span className="measure-value">{p.measure.after}</span>,{' '}
                  {p.measure.note}.
                </p>
              )}
              {p.code && (
                <pre className="code">
                  <code>{p.code}</code>
                </pre>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="group" aria-labelledby="contact">
        <h2 id="contact" className="group-name">
          Contact
        </h2>
        <ul className="branch">
          <li className="node">
            <p>
              <a href="mailto:hawakiki@proton.me">hawakiki@proton.me</a>
            </p>
            <p className="node-detail">
              Usually around 21:00–09:00 UTC on weekdays. Weekends vary.
            </p>
          </li>
          <li className="node">
            <p>
              <a href="https://github.com/Hawakiki">github.com/Hawakiki</a>
            </p>
          </li>
        </ul>
      </section>
    </main>
  )
}

export default App
