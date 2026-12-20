import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  RotateCcw,
  FileText,
  LockKeyhole,
  LockKeyholeOpen,
  KeyRound,
  ShieldCheck,
  ShieldAlert,
  Upload,
  Send,
  Check,
  CircleDashed,
} from 'lucide-react'
import { encode, hex, digest, bits, flip, makeKey, seal, open, makePair, wrap, unwrap } from './crypto'

function Reset({ reset }) {
  return (
    <button className="icon" title="Réinitialiser" onClick={reset}>
      <RotateCcw />
    </button>
  )
}
function Notice({ bad = false, children }) {
  const Icon = bad ? ShieldAlert : ShieldCheck
  return (
    <div role="status" className={'notice ' + (bad ? 'fail' : '')}>
      <Icon />
      {children}
    </div>
  )
}
function Tabs({ labels, selected, choose }) {
  return (
    <div className="tabs">
      {labels.map((v, i) => (
        <button key={v} aria-pressed={i === selected} onClick={() => choose(i)}>
          {v}
        </button>
      ))}
    </div>
  )
}
function Hex({ children }) {
  const isDigest = typeof children === 'string' && /^[0-9a-f]{64}$/.test(children)
  return (
    <code className="hex">
      {isDigest ? (
        <>
          {children.slice(0, 32)}
          <wbr />
          {children.slice(32)}
        </>
      ) : (
        children
      )}
    </code>
  )
}
function Field({ value, change, label, disabled = false, max = 80 }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        value={value}
        disabled={disabled}
        autoComplete="off"
        spellCheck="false"
        maxLength={max}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  )
}
function Avalanche() {
  const [text, edit] = useState('Bonjour Fès'),
    [mode, setMode] = useState(0),
    [other, setOther] = useState('Bonjour Fès !'),
    [bit, pick] = useState(7)
  const [result, save] = useState(null)
  const input = encode(text),
    index = Math.min(bit, Math.max(0, input.length * 8 - 1))
  const changed = mode ? encode(other) : input.length ? flip(input, index) : input
  useEffect(() => {
    let current = true
    Promise.all([digest(input), digest(changed)]).then(([a, b]) => {
      if (!current) return
      const aa = bits(a),
        bb = bits(b)
      const diff = Array.from(aa, (v, i) => v !== bb[i])
      save({ a: hex(a), b: hex(b), diff, total: diff.filter(Boolean).length })
    })
    return () => {
      current = false
    }
  }, [text, mode, other, index])
  return (
    <div className="experiment">
      <div className="tools">
        <Tabs labels={['Inverser un bit', 'Comparer deux textes']} selected={mode} choose={setMode} />
        <Reset
          reset={() => {
            edit('Bonjour Fès')
            setMode(0)
            pick(7)
            setOther('Bonjour Fès !')
          }}
        />
      </div>
      <div className="split">
        <section className="panel">
          <Field label="Message original" value={text} change={edit} />
          <Hex>{result?.a}</Hex>
          {mode ? (
            <Field label="Second message" value={other} change={setOther} />
          ) : (
            <div className="bitpick">
              <div>
                {input.length
                  ? 'Bit inversé · ' + (index + 1) + ' / ' + input.length * 8
                  : 'Saisissez au moins un caractère.'}
                {input.length > 0 && (
                  <code>
                    {bits(input).slice(index - (index % 8), index - (index % 8) + 8)} →{' '}
                    {bits(changed).slice(index - (index % 8), index - (index % 8) + 8)}
                  </code>
                )}
              </div>
              <input
                aria-label="Bit à inverser"
                type="range"
                min="0"
                max={Math.max(0, input.length * 8 - 1)}
                value={index}
                disabled={!input.length}
                onChange={(e) => pick(+e.target.value)}
              />
            </div>
          )}
          <Hex>{result?.b}</Hex>
        </section>
        <section className="panel graph">
          <div className="resultCount" role="status">
            <b>{result?.total ?? 0}</b> / 256 bits modifiés{' '}
            <strong>{(((result?.total ?? 0) * 100) / 256).toFixed(1).replace('.', ',')} %</strong>
          </div>
          <div className="bitmap" aria-hidden="true">
            {result?.diff.map((flag, i) => (
              <i key={i} className={flag ? 'lit' : ''} />
            ))}
          </div>
          <p>
            Chaque case représente un bit de l’empreinte. Les cases turquoise indiquent les bits
            différents.
          </p>
        </section>
      </div>
    </div>
  )
}
const original = 'Relevé de notes — Réseaux : 12/20'
const demo = (changed = false) =>
  new File(
    [changed ? original.replace('12/20', '17/20') : original],
    changed ? 'releve-modifie.txt' : 'releve.txt',
    { type: 'text/plain' },
  )
const reference = demo(),
  modified = demo(true)
const initial = () => [reference, modified]
function Files() {
  const [files, set] = useState(initial),
    [values, save] = useState([]),
    [error, fail] = useState('')
  useEffect(() => {
    let current = true
    save([])
    Promise.all(files.map(async (file) => hex(await digest(await file.arrayBuffer()))))
      .then((arr) => {
        if (current) save(arr)
      })
      .catch(() => {
        if (current) fail('Lecture impossible. Choisissez un autre fichier.')
      })
    return () => {
      current = false
    }
  }, [files])
  function load(file, i) {
    if (!file) return
    if (file.size > 32 * 1024 * 1024) {
      fail('Le fichier dépasse 32 Mio. Les fichiers affichés restent inchangés.')
      return
    }
    fail('')
    set(files.map((f, k) => (i === k ? file : f)))
  }
  const match = values[0] === values[1]
  return (
    <div className="experiment">
      <div className="tools">
        <div className="buttons">
          <button onClick={() => load(files[0], 1)}>Copier l’original</button>
          <button
            onClick={() => {
              fail('')
              set(initial())
            }}
          >
            Exemple modifié
          </button>
        </div>
        <span className="note">32 Mio maximum par fichier</span>
      </div>
      <div className="split">
        {files.map((f, i) => (
          <section className="panel filebox" key={i}>
            <small>{i ? 'Fichier reçu' : 'Original de confiance'}</small>
            <h2>
              <FileText />
              {f.name}
            </h2>
            <p>
              {f === reference ? '12/20 · ' : f === modified ? '17/20 · ' : ''}
              {f.size.toLocaleString('fr-FR')} octets · SHA-256
            </p>
            <Hex>{values[i] || 'Calcul en cours…'}</Hex>
            <label className="upload">
              <Upload size={17} />
              Choisir un fichier
              <input
                type="file"
                aria-label={i ? 'Fichier reçu' : 'Original de confiance'}
                onChange={(e) => {
                  load(e.target.files[0], i)
                  e.target.value = ''
                }}
              />
            </label>
          </section>
        ))}
      </div>
      {error ? (
        <Notice bad>{error}</Notice>
      ) : (
        values.length > 0 && (
          <Notice bad={!match}>
            {match
              ? 'Empreintes identiques. Les contenus correspondent avec une très forte probabilité.'
              : 'Empreintes différentes. Les deux fichiers ne contiennent pas les mêmes octets.'}
          </Notice>
        )
      )}
    </div>
  )
}
function AES() {
  const [message, edit] = useState('Réunion à 14 h'),
    [packet, store] = useState(null),
    [mode, choose] = useState(0)
  const [answer, show] = useState(null),
    [busy, wait] = useState(false)
  const key = useRef(null)
  function reset() {
    edit('Réunion à 14 h')
    store(null)
    choose(0)
    show(null)
    key.current = null
  }
  async function run(decrypt) {
    wait(true)
    show(null)
    try {
      if (decrypt) {
        const k = mode === 1 ? await makeKey() : key.current
        const clear = await open(packet, k, mode === 2)
        show({ text: 'Message authentifié et déchiffré · ' + clear })
      } else {
        key.current ??= await makeKey()
        store(await seal(message, key.current))
        choose(0)
      }
    } catch (e) {
      show({
        bad: true,
        text:
          decrypt && e.name === 'OperationError'
            ? 'Échec de l’authentification. Aucun texte en clair restitué.'
            : 'Calcul indisponible. Réessayez dans un navigateur récent.',
      })
    } finally {
      wait(false)
    }
  }
  const data = packet && (mode === 2 ? flip(packet.bytes) : packet.bytes)
  return (
    <div className="experiment">
      <div className="split">
        <section className="panel aesForm">
          <Field
            value={message}
            label="Message en clair"
            disabled={busy}
            change={(v) => {
              edit(v)
              store(null)
              show(null)
              choose(0)
            }}
          />
          <div className="buttons">
            <button disabled={busy || !message} className="primary" onClick={() => run(false)}>
              <LockKeyhole />
              {packet ? 'Chiffrer à nouveau' : 'Chiffrer'}
            </button>
            {!busy && <Reset reset={reset} />}
          </div>
          <div className="divider" />
          <small>Essai de déchiffrement</small>
          <Tabs
            labels={['Original', 'Autre clé', 'Bit modifié']}
            selected={mode}
            choose={(n) => {
              if (!busy) {
                choose(n)
                show(null)
              }
            }}
          />
          <button disabled={busy || !packet} onClick={() => run(true)}>
            <LockKeyholeOpen />
            Déchiffrer
          </button>
        </section>
        <section className="panel envelope">
          <div className="tools">
            <h2>Envoi AES-256-GCM</h2>
            <KeyRound />
          </div>
          <span>Nonce · 96 bits</span>
          <Hex>{packet ? hex(packet.iv) : 'Généré à chaque envoi'}</Hex>
          <span>Texte chiffré {mode === 2 && packet ? '· 1 bit modifié' : ''}</span>
          <Hex>{data ? hex(data.slice(0, -16)) : 'En attente du message'}</Hex>
          <span>Étiquette · 128 bits</span>
          <Hex>{data ? hex(data.slice(-16)) : 'Calculée pendant le chiffrement'}</Hex>
        </section>
      </div>
      {answer ? (
        <Notice bad={answer.bad}>{answer.text}</Notice>
      ) : (
        <p className="note">
          La clé secrète reste en mémoire pendant cette simulation. Chiffrez deux fois le même message
          pour comparer les résultats.
        </p>
      )}
    </div>
  )
}
const stages = [
  ['Créer les clés', 'Bob génère sa paire de clés RSA. Alice génère une clé AES aléatoire de 256 bits.'],
  ['Chiffrer le texte', 'Alice chiffre le message avec AES-GCM. La clé de session reste chez Alice.'],
  [
    'Protéger la clé',
    'Alice chiffre la clé AES avec la clé publique de Bob. Seul le détenteur de la clé privée correspondante peut la récupérer.',
  ],
  [
    'Ouvrir l’envoi',
    'Bob récupère la clé AES avec sa clé privée, puis vérifie et déchiffre le message.',
  ],
]
function Hybrid() {
  const [text, edit] = useState('Bonjour Bob !'),
    [step, set] = useState(0),
    [busy, wait] = useState(false),
    [info, show] = useState(''),
    [error, fail] = useState(false)
  const session = useRef({})
  async function advance() {
    const s = session.current
    wait(true)
    fail(false)
    try {
      if (step === 0) {
        ;[s.bob, s.aliceKey] = await Promise.all([makePair(), makeKey(true)])
        show('RSA-OAEP · 2 048 bits   /   AES · 256 bits')
      }
      if (step === 1) {
        s.packet = await seal(text, s.aliceKey)
        show('Message et étiquette · ' + hex(s.packet.bytes))
      }
      if (step === 2) {
        s.wrapped = await wrap(s.aliceKey, s.bob)
        show('Clé protégée · ' + s.wrapped.byteLength + ' octets · ' + hex(s.wrapped).slice(0, 32) + '…')
      }
      if (step === 3) {
        const received = await unwrap(s.wrapped, s.bob)
        show('Texte reçu par Bob · ' + (await open(s.packet, received)))
      }
      set(step + 1)
    } catch {
      fail(true)
    } finally {
      wait(false)
    }
  }
  function reset() {
    session.current = {}
    set(0)
    show('')
    fail(false)
  }
  return (
    <div className="experiment">
      <div className="split">
        <section className="panel hybrid">
          <Field
            label="Message d’Alice"
            value={text}
            max={48}
            change={edit}
            disabled={step > 0 || busy}
          />
          {stages.map(([label], i) => (
            <div key={label} className={i < step ? 'done' : i === step ? 'now' : ''}>
              {i < step ? <Check /> : <CircleDashed />}
              {label}
            </div>
          ))}
        </section>
        <section className="panel delivery">
          <div className="path" data-stage={step}>
            <span>
              <Send />
              Alice
            </span>
            <ArrowRight />
            <span>
              <LockKeyhole />
              Envoi
            </span>
            <ArrowRight />
            <span>
              <KeyRound />
              Bob
            </span>
          </div>
          <small>{step === 4 ? 'Livraison terminée' : 'Étape ' + (step + 1) + ' / 4'}</small>
          <p>
            {step === 4
              ? 'La clé privée de Bob n’a jamais quitté le destinataire. La vérification AES-GCM a réussi.'
              : stages[step][1]}
          </p>
          <div className="buttons">
            {step < 4 ? (
              <button className="primary" onClick={advance} disabled={!text || busy}>
                {busy ? 'Calcul…' : stages[step][0]}
                <ArrowRight />
              </button>
            ) : (
              <button className="primary" onClick={reset}>
                <RotateCcw />
                Rejouer
              </button>
            )}
            {step > 0 && step < 4 && !busy && <Reset reset={reset} />}
          </div>
        </section>
      </div>
      {error ? (
        <Notice bad>Calcul interrompu. Réessayez dans un navigateur récent.</Notice>
      ) : info ? (
        <div role="status">
          <Hex>{info}</Hex>
        </div>
      ) : (
        <p className="note">
          Alice et Bob sont simulés dans ce navigateur. La clé publique de Bob est supposée authentique.
        </p>
      )}
    </div>
  )
}
const labs = { avalanche: Avalanche, files: Files, aes: AES, hybrid: Hybrid }
export default function Lab({ id }) {
  const Component = labs[id]
  return globalThis.crypto?.subtle ? (
    <Component />
  ) : (
    <p>Web Crypto est indisponible. Ouvrez la présentation via HTTPS ou sur localhost.</p>
  )
}
