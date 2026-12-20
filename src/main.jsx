import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Fingerprint,
  FileCheck2,
  LockKeyhole,
  KeyRound,
  Play,
  Maximize,
  Minimize,
  List,
  House,
  X,
  BookOpen,
  FlaskConical,
  ExternalLink,
  Printer,
  Download,
  ChevronDown,
  GraduationCap,
} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/source-serif-4/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './style.css'
import './labs.css'
import Print from './Print'
import { slides, chapters, exercises, decisions, vocabulary } from './lessons'
import { references } from './course'
import Lab from './Labs'
import logo from './fst-fes-logo.png'
const num = (n) => String(n).padStart(2, '0')
const labs = slides.filter((s) => s.lab)
const demos = [
  [Fingerprint, 'Effet avalanche', 'SHA-256'],
  [FileCheck2, 'Intégrité des fichiers', 'Comparaison'],
  [LockKeyhole, 'Clé secrète', 'AES-GCM'],
  [KeyRound, 'Envoi hybride', 'RSA-OAEP + AES'],
]
const chapter = (n) => Math.min(chapters.length - 1, Math.floor((n - 1) / 4))
const total = slides.length
function locationState() {
  const hash = location.hash.slice(1)
  // Les liens numériques historiques ouvrent la leçon correspondante.
  const legacy = [0, 1, 5, 7, 8, 9, 10, 11, 13, 15, 16, 17, 19, 20, 22, 25, 23]
  const [mode, str] = hash.split('-')
  const page = legacy[hash] ?? Number(str)
  return page >= 1 && page <= total && Number.isInteger(page)
    ? { mode: mode === 'lire' ? 'read' : 'show', page }
    : { mode: 'home', page: 0 }
}
function Cover({ go }) {
  return (
    <div className="home">
      <div className="hero">
        <div>
          <small>
            <i />
            Cryptographie appliquée
          </small>
          <h1>
            Hachage <span>&amp;</span>
            <br />
            chiffrement
          </h1>
          <p>
            Suivez un relevé de notes pour apprendre à vérifier un fichier, à protéger son contenu et à
            identifier son auteur.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => go(1, 'read')}>
              <BookOpen />
              Lire le cours
            </button>
            <button onClick={() => go(1, 'show')}>
              <Play />
              Présenter
            </button>
          </div>
          <div className="meta">
            6 chapitres <i /> {total} diapositives <i /> 6 exercices corrigés
          </div>
        </div>
        <Print />
      </div>
      <section className="quick">
        <h2>Simulations interactives</h2>
        <div className="chapters">
          {demos.map(([Icon, title, type], i) => (
            <button key={title} onClick={() => go(slides.indexOf(labs[i]) + 1, 'show')}>
              <Icon />
              <div>
                <b>{title}</b>
                <span>{type}</span>
              </div>
              <ArrowUpRight />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
function Example({ data }) {
  const [title, lines, caption] = data
  return (
    <figure>
      <small>Exemple</small>
      <h3>{title}</h3>
      <div>
        {lines.map((line) => (
          <code key={line}>{line}</code>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
function Special({ s }) {
  if (s.lab) return <Lab id={s.lab} />
  if (s.refs)
    return (
      <div className="refs">
        {references.map(([id, t, d, url]) => (
          <a key={url} href={url} target="_blank" rel="noreferrer">
            <small>{id}</small>
            <div>
              <b>{t}</b>
              <p>{d}</p>
            </div>
            <ExternalLink size={16} />
          </a>
        ))}
      </div>
    )
  if (s.glossary)
    return (
      <dl>
        {vocabulary.map(([term, def]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{def}</dd>
          </div>
        ))}
      </dl>
    )
  if (s.table)
    return (
      <table>
        <thead>
          <tr>
            <th>Besoin</th>
            <th>Mécanisme</th>
            <th>Condition</th>
          </tr>
        </thead>
        <tbody>
          {decisions.map(([a, b, c]) => (
            <tr key={a}>
              <th>{a}</th>
              <td>{b}</td>
              <td>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
}
function Points({ s }) {
  return (
    <div className="points">
      {s.points.map(([label, text], i) => (
        <div key={label}>
          <span>{num(i + 1)}</span>
          <div>
            <h3>{label}</h3>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
function Summary({ s, page }) {
  return (
    <div className="slide" key={page}>
      <div className="heading">
        <small>
          <i />
          {num(chapter(page) + 1)} / {chapters[chapter(page)][0]} {s.lab && ' · Simulation'}
        </small>
        <h1>{s.title}</h1>
        <p>{s.intro}</p>
      </div>
      {s.example ? (
        <div className="pair">
          <Points s={s} />
          <Example data={s.example} />
        </div>
      ) : (
        <Special s={s} />
      )}
    </div>
  )
}
function Reading({ page, go, update }) {
  const ch = chapter(page)
  const prev = useRef(page)
  useLayoutEffect(() => {
    if (page !== prev.current) {
      document.getElementById('section-' + page)?.scrollIntoView({ block: 'start' })
      prev.current = page
    }
  }, [page])
  useLayoutEffect(() => {
    if (page !== ch * 4 + 1) document.getElementById('section-' + page)?.scrollIntoView()
    else window.scrollTo(0, 0)
    const sections = [...document.querySelectorAll('.segment')]
    const scrolling = () => {
      let visible =
        sections.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.38).pop() || sections[0]
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) visible = sections.at(-1)
      const n = Number(visible.dataset.n)
      if (prev.current !== n) {
        prev.current = n
        update(n)
      }
    }
    window.addEventListener('scroll', scrolling, { passive: true })
    return () => window.removeEventListener('scroll', scrolling)
  }, [])
  return (
    <div className="reader">
      <aside>
        <small>Parcours du cours</small>
        {chapters.map(([label], i) => (
          <button
            key={label}
            onClick={() => go(i * 4 + 1, 'read')}
            aria-current={ch === i ? 'step' : undefined}
          >
            <span>{num(i + 1)}</span>
            {label}
          </button>
        ))}
        <a href="./Cours-Hachage-Chiffrement.pdf" download className="pdf">
          <Download />
          Cours en PDF
        </a>
        <button className="printBtn" onClick={() => window.print()}>
          <Printer />
          Imprimer le chapitre
        </button>
      </aside>
      <div className="paper">
        <a href="./Cours-Hachage-Chiffrement.pdf" download className="mobilePDF">
          <Download />
          Cours en PDF
        </a>
        <div className="chapterIntro">
          <small>
            <i />
            Chapitre {num(ch + 1)} sur 06
          </small>
          <h1>{chapters[ch][0]}</h1>
          <p>{chapters[ch][1]}</p>
        </div>
        {slides.slice(ch * 4, ch === 5 ? total : ch * 4 + 4).map((s, i) => {
          const n = ch * 4 + i + 1
          return (
            <section key={n} data-n={n} className="segment" id={'section-' + n}>
              <div className="sub">
                <small>
                  {s.lab ? 'Simulation guidée' : 'Leçon'} {num(n)}
                </small>
                <button onClick={() => go(n, 'show')} title="Présenter cette page">
                  <Play />
                  Présenter
                </button>
              </div>
              <h2>{s.title}</h2>
              <p className="lead">{s.intro}</p>
              {s.example ? (
                <>
                  <div className="recap">
                    {s.points.map(([label, text]) => (
                      <p key={label}>
                        <strong>{label}</strong> {text}
                      </p>
                    ))}
                  </div>
                  <Example data={s.example} />
                  <div className="exposition">
                    {s.reading.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {s.lab && <h3>Manipulation</h3>}
                  <Special s={s} />
                  {s.reading && (
                    <div className="exposition">
                      <h3>{s.lab ? 'Comment interpréter les résultats' : 'Raisonnement'}</h3>
                      {s.reading.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          )
        })}
        <div className="exercise">
          <small>
            <GraduationCap />
            Exercice d’application
          </small>
          <h2>À vous de l’expliquer</h2>
          <p>{exercises[ch][0]}</p>
          <details>
            <summary>
              Voir le corrigé <ChevronDown />
            </summary>
            <p>{exercises[ch][1]}</p>
          </details>
        </div>
        <div className="ends">
          {ch > 0 && (
            <button onClick={() => go((ch - 1) * 4 + 1, 'read')}>
              <ArrowLeft />
              Précédent
            </button>
          )}
          <button className="primary" onClick={() => go(ch === 5 ? 0 : (ch + 1) * 4 + 1, 'read')}>
            {ch === 5 ? 'Retour à l’accueil' : 'Chapitre suivant'}
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  )
}
function Menu({ type, close, current, go }) {
  const ref = useRef(null)
  const choices = type === 'labs' ? labs : slides
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const buttons = Array.from(dialog.querySelectorAll('.links button'))
    const selected = buttons.find((b) => b.ariaCurrent) || buttons[0]
    selected.focus()
    function key(e) {
      let i = buttons.indexOf(document.activeElement)
      if (['ArrowDown', 'ArrowRight', 'PageDown', 'ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        const delta = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key) ? 1 : -1
        buttons[(i + delta + buttons.length) % buttons.length].focus()
      }
      if (['b', 'B', ':'].includes(e.key)) {
        e.preventDefault()
        if (i >= 0) buttons[i].click()
        else close()
      }
    }
    dialog.addEventListener('keydown', key)
    return () => {
      dialog.removeEventListener('keydown', key)
      dialog.close()
    }
  }, [])
  return (
    <dialog
      aria-label={type === 'labs' ? 'Simulations interactives' : 'Sommaire'}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="menu">
        <header>
          <h2>{type === 'labs' ? 'Simulations interactives' : 'Sommaire'}</h2>
          <button title="Fermer" className="icon" onClick={close}>
            <X />
          </button>
        </header>
        <div className={'links ' + type}>
          {choices.map((s) => {
            const n = slides.indexOf(s) + 1
            return (
              <button
                key={s.title}
                aria-current={current === n ? 'page' : undefined}
                onClick={() => go(n)}
              >
                <strong>{num(n)}</strong>
                <div>
                  <small>{s.lab ? 'Simulation' : chapters[chapter(n)][0]}</small>
                  <b>{s.title}</b>
                </div>
                {s.lab && <FlaskConical />}
              </button>
            )
          })}
        </div>
      </div>
    </dialog>
  )
}

function App() {
  const [state, set] = useState(locationState),
    [menu, open] = useState(''),
    [full, setFull] = useState(false)
  const { mode, page } = state,
    home = !page,
    read = mode === 'read'
  const replace = (n, m) =>
    history.replaceState(
      null,
      '',
      location.pathname + location.search + (n ? '#' + (m === 'read' ? 'lire' : 'diapo') + '-' + n : ''),
    )
  function go(n, m = read ? 'read' : 'show') {
    open('')
    set({ mode: n ? m : 'home', page: n })
    replace(n, m)
    if (!(read && m === 'read' && chapter(n) === chapter(page))) window.scrollTo(0, 0)
    else if (n === page) document.getElementById('section-' + n)?.scrollIntoView()
  }
  function update(n) {
    replace(n, 'read')
    set({ page: n, mode: 'read' })
  }
  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }
  useEffect(() => {
    const hash = () => {
      set(locationState())
      open('')
      window.scrollTo(0, 0)
    }
    const update = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', update)
    window.addEventListener('hashchange', hash)
    return () => {
      document.removeEventListener('fullscreenchange', update)
      window.removeEventListener('hashchange', hash)
    }
  }, [])
  useEffect(() => {
    document.title = (page ? slides[page - 1].title + ' · ' : '') + 'Hachage & chiffrement · FST Fès'
    function key(e) {
      if (
        menu ||
        e.defaultPrevented ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.target.closest('input,select,textarea')
      )
        return
      if (['b', 'B', ':'].includes(e.key)) open('all')
      else if (['f', 'F'].includes(e.key)) fullscreen()
      else if (read) return
      else if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) && page < total) go(page + 1)
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) && page) go(page - 1)
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(total)
      else if (['Enter', ' '].includes(e.key) && !e.target.closest('button,a') && page < total)
        go(page + 1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <main className={home ? 'cover' : read ? 'book' : 'deck'}>
      <header className="top">
        <button className="brand" title="Accueil" onClick={() => go(0)}>
          <img src={logo} alt="" />
          <div>
            FST Fès <span>·</span> USMBA<p>Faculté des Sciences et Techniques</p>
          </div>
        </button>
        <nav>
          {!home && (
            <button className="icon homeIcon" title="Accueil" onClick={() => go(0)}>
              <House />
            </button>
          )}
          {!home && (
            <button
              className="mode"
              onClick={() => go(page, read ? 'show' : 'read')}
              title={read ? 'Présenter' : 'Lire le cours'}
            >
              {read ? <Play /> : <BookOpen />}
              <span>{read ? 'Présenter' : 'Lire le cours'}</span>
            </button>
          )}
          <button title="Sommaire" onClick={() => open('all')}>
            <List />
            <span>Sommaire</span>
          </button>
          {document.fullscreenEnabled && (
            <button title={full ? 'Réduire' : 'Plein écran'} className="icon" onClick={fullscreen}>
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
        </nav>
      </header>
      {home ? (
        <Cover go={go} />
      ) : read ? (
        <Reading key={chapter(page)} {...{ page, go, update }} />
      ) : (
        <Summary s={slides[page - 1]} page={page} />
      )}
      {mode === 'show' && (
        <footer className="foot">
          <button title="Simulations" className="jump" onClick={() => open('labs')}>
            <FlaskConical />
            <span>Simulations</span>
          </button>
          <div className="pages">
            <b>{num(page)}</b> / {total}
            <progress max={total} value={page} />
          </div>
          <nav>
            <button title="Diapositive précédente" className="icon" onClick={() => go(page - 1)}>
              <ArrowLeft />
            </button>
            <button className="primary" onClick={() => go(page === total ? 0 : page + 1)}>
              {page === total ? 'Accueil' : 'Suivant'}
              <ArrowRight />
            </button>
          </nav>
        </footer>
      )}
      {menu && (
        <Menu
          type={menu}
          current={page}
          close={() => open('')}
          go={(n) => go(n, read || home ? 'read' : 'show')}
        />
      )}
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
