import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Fingerprint,
  FileCheck2,
  LockKeyhole,
  KeyRound,
  ChevronLeft,
  ChevronRight,
  Play,
  Maximize,
  Minimize,
  List,
  House,
  X,
  Layers,
  FlaskConical,
  ExternalLink,
} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './style.css'
import Chip from './Chip'
import Figure from './Figure'
import { slides, references, comparison } from './course'
import Lab from './Labs'
import './labs.css'
import logo from './fst-fes-logo.png'

const num = (n) => String(n).padStart(2, '0')
const total = slides.length
const labs = slides.filter((s) => s.lab)
const indexFromHash = () => Math.min(total, Math.max(0, parseInt(location.hash.slice(1), 10) || 0))

const demos = [
  [Fingerprint, 'Effet avalanche', 'SHA-256 bit par bit'],
  [FileCheck2, 'Intégrité des fichiers', 'Comparer deux fichiers'],
  [LockKeyhole, 'Clé secrète', 'AES-256-GCM'],
  [KeyRound, 'Envoi hybride', 'RSA-OAEP et AES'],
]
function Cover({ start }) {
  return (
    <div className="home">
      <div className="hero">
        <div className="heroText">
          <small>
            <i />
            Cryptographie appliquée
          </small>
          <h1>
            Hachage <span>&amp;</span>
            <br />
            Chiffrement
          </h1>
          <p>Comment vérifier un fichier, protéger un message et transmettre une clé de façon sûre ?</p>
          <div className="actions">
            <button className="primary" onClick={start}>
              <Play fill="currentColor" />
              Démarrer la présentation
            </button>
            <span>
              <Layers size={17} />
              {total} diapositives
            </span>
          </div>
        </div>
        <Chip />
      </div>
      <section className="demos" aria-labelledby="labsTitle">
        <h2 id="labsTitle">Simulations interactives</h2>
        <div className="chapters">
          {demos.map(([Icon, title, note], i) => (
            <button key={title} onClick={() => start(slides.indexOf(labs[i]) + 1)}>
              <Icon />
              <div>
                <b>{title}</b>
                <p>{note}</p>
              </div>
              <ArrowUpRight />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
function Course({ slide: s }) {
  if (s.table)
    return (
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Hachage · SHA-256</th>
            <th>Chiffrement · AES-GCM</th>
          </tr>
        </thead>
        <tbody>
          {comparison.map(([label, a, b]) => (
            <tr key={label}>
              <th>{label}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  if (s.refs)
    return (
      <div className="refs">
        {references.map(([id, t, d, url]) => (
          <a key={id} href={url} target="_blank" rel="noreferrer">
            <small>{id}</small>
            <div>
              <b>{t}</b>
              <p>{d}</p>
            </div>
            <ExternalLink size={18} />
          </a>
        ))}
      </div>
    )
  return (
    <div className="lesson">
      <div>
        {s.rows.map(([title, desc], i) => (
          <article key={title}>
            <small>{num(i + 1)}</small>
            <div>
              <h2>{title}</h2>
              <p>{desc}</p>
            </div>
          </article>
        ))}
      </div>
      <Figure slide={s} />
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
                  <small>{s.section}</small>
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
  const [page, setPage] = useState(indexFromHash),
    [menu, setMenu] = useState(''),
    [full, setFull] = useState(false)
  const slide = slides[page - 1]
  function go(n) {
    setMenu('')
    setPage(n)
    history.replaceState(null, '', location.pathname + location.search + (n ? '#' + n : ''))
    window.scrollTo(0, 0)
  }
  function advance(d) {
    if (page + d >= 0 && page + d <= total) go(page + d)
  }
  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }
  function start(n) {
    if (!document.fullscreenElement && document.fullscreenEnabled) fullscreen()
    go(typeof n === 'number' ? n : 1)
  }
  useEffect(() => {
    const update = () => setFull(!!document.fullscreenElement)
    const hash = () => go(indexFromHash())
    document.addEventListener('fullscreenchange', update)
    window.addEventListener('hashchange', hash)
    return () => {
      document.removeEventListener('fullscreenchange', update)
      window.removeEventListener('hashchange', hash)
    }
  }, [])
  useEffect(() => {
    document.title = (slide ? slide.title + ' · ' : '') + 'Hachage & Chiffrement · FST Fès'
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
      if (['b', 'B', ':'].includes(e.key)) setMenu('all')
      else if (['f', 'F'].includes(e.key)) fullscreen()
      else if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) advance(1)
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) advance(-1)
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(total)
      else if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button'))
        page ? advance(1) : start()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <main className={page ? 'deck' : 'cover'}>
      <header className="top">
        <button className="brand" onClick={() => go(0)} title="Accueil">
          <img src={logo} alt="" />
          <div>
            FST FÈS <span>·</span> USMBA<p>Faculté des Sciences et Techniques</p>
          </div>
        </button>
        <nav>
          {page > 0 && (
            <button className="icon" title="Accueil" onClick={() => go(0)}>
              <House />
            </button>
          )}
          <button onClick={() => setMenu('all')}>
            <List />
            Sommaire <kbd>B</kbd>
          </button>
          {document.fullscreenEnabled && (
            <button title={full ? 'Réduire' : 'Plein écran'} className="icon" onClick={fullscreen}>
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
        </nav>
      </header>
      {page ? (
        <div className="slide" data-section={slide.section} key={page}>
          <div className="heading">
            <small>
              <i />
              {slide.section}
            </small>
            <h1>{slide.title}</h1>
            <p>{slide.intro}</p>
          </div>
          {slide.lab ? <Lab id={slide.lab} /> : <Course slide={slide} />}
        </div>
      ) : (
        <Cover start={start} />
      )}
      {page ? (
        <footer className="foot">
          <button title="Simulations" className="jump" onClick={() => setMenu('labs')}>
            <FlaskConical />
            <span>Simulations</span>
          </button>
          <div className="pages">
            <b>{num(page)}</b> / {total}
            <div>
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  aria-label={s.title}
                  title={s.title}
                  aria-current={i + 1 === page ? 'page' : undefined}
                  data-done={i < page}
                  onClick={() => go(i + 1)}
                />
              ))}
            </div>
          </div>
          <nav>
            <button title="Diapositive précédente" className="icon" onClick={() => go(page - 1)}>
              <ChevronLeft />
            </button>
            <button className="primary" onClick={() => go(page === total ? 0 : page + 1)}>
              {page === total ? 'Accueil' : 'Suivant'}
              <ChevronRight />
            </button>
          </nav>
        </footer>
      ) : (
        <footer className="foot">
          <span>
            FST Fès <em /> Année universitaire 2026–2027
          </span>
          <span>
            <kbd>
              <ArrowLeft />
            </kbd>
            <kbd>
              <ArrowRight />
            </kbd>{' '}
            Navigation au clavier
          </span>
        </footer>
      )}
      {menu && <Menu type={menu} current={page} close={() => setMenu('')} go={go} />}
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
