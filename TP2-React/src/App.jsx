import { useState } from 'react'
import { CONCERTS, DAYS, GROUPS, SCENES } from './data.js'

const Icon = ({ name }) => {
  const paths = {
    plus: 'M12 5v14M5 12h14',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    list: 'M4 6h16M4 12h16M4 18h10',
    star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z',
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

function SceneTag({ scene }) {
  return (
    <span className="scene-tag" style={{ '--scene': SCENES[scene].color }}>
      {scene}
    </span>
  )
}

function ConcertCard({ concert, selected, onToggle, showDay }) {
  const { artist, style, scene, start, end, day } = concert
  return (
    <article className={`card${selected ? ' is-selected' : ''}`} style={{ '--scene': SCENES[scene].color }}>
      <div className="card-time">
        <strong>{start}</strong>
        <span>{end}</span>
      </div>
      <div className="card-body">
        <h3>{artist}</h3>
        <p>
          {style} {showDay && <span className="day-chip">{day}</span>}
        </p>
        <SceneTag scene={scene} />
        {selected && <span className="in-plan">Dans mon parcours</span>}
      </div>
      <button
        className="toggle"
        aria-pressed={selected}
        aria-label={`${selected ? 'Retirer' : 'Ajouter'} ${artist} ${selected ? 'de' : 'à'} mon parcours`}
        onClick={() => onToggle(concert.id)}
      >
        <Icon name={selected ? 'check' : 'plus'} />
      </button>
    </article>
  )
}

function Programme({ day, selected, onToggle }) {
  return (
    <>
      <ul className="legend" aria-label="Légende des scènes">
        {Object.keys(SCENES).map((s) => (
          <li key={s}><SceneTag scene={s} /></li>
        ))}
      </ul>
      {GROUPS[day].map((g) => (
        <section key={g.id} className={`group${g.simultane ? ' is-parallel' : ''}`}>
          <header>
            <h2>{g.label}</h2>
            <span>{g.simultane ? 'En même temps' : 'À la suite'}</span>
          </header>
          {CONCERTS.filter((c) => c.group === g.id).map((c) => (
            <ConcertCard key={c.id} concert={c} selected={selected.has(c.id)} onToggle={onToggle} />
          ))}
        </section>
      ))}
    </>
  )
}

function Parcours({ selected, onToggle, goProgramme }) {
  const items = CONCERTS.filter((c) => selected.has(c.id))
  if (items.length === 0) {
    return (
      <div className="empty">
        <Icon name="star" />
        <h2>Votre parcours est vide</h2>
        <p>Appuyez sur + à côté d’un concert pour l’ajouter ici.</p>
        <button className="primary" onClick={goProgramme}>Voir le programme</button>
      </div>
    )
  }
  return (
    <>
      {DAYS.map((d) => {
        const list = items.filter((c) => c.day === d.id)
        if (!list.length) return null
        return (
          <section key={d.id} className="group">
            <header>
              <h2>{d.label}</h2>
              <span>{list.length} concert{list.length > 1 ? 's' : ''}</span>
            </header>
            {list.map((c) => (
              <ConcertCard key={c.id} concert={c} selected onToggle={onToggle} />
            ))}
          </section>
        )
      })}
    </>
  )
}

export default function App() {
  const [day, setDay] = useState('samedi')
  const [view, setView] = useState('programme')
  const [selected, setSelected] = useState(new Set())

  const toggle = (id) =>
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <div className="app">
      <header className="top">
        <h1>Festival de nimes</h1>
        <p>Festival · 3 scènes · 2 jours</p>
        {view === 'programme' && (
          <div className="days" role="group" aria-label="Choisir la journée">
            {DAYS.map((d) => (
              <button key={d.id} type="button" aria-pressed={day === d.id}
                className={day === d.id ? 'active' : ''} onClick={() => setDay(d.id)}>
                {d.label}
              </button>
            ))}
          </div>
        )}
        {view === 'parcours' && <h2 className="view-title">Mon parcours</h2>}
      </header>

      <main>
        {view === 'programme'
          ? <Programme day={day} selected={selected} onToggle={toggle} />
          : <Parcours selected={selected} onToggle={toggle} goProgramme={() => setView('programme')} />}
      </main>

      <nav className="tabbar" aria-label="Navigation principale">
        <button className={view === 'programme' ? 'active' : ''} onClick={() => setView('programme')}
          aria-current={view === 'programme' ? 'page' : undefined}>
          <Icon name="list" /> Programme
        </button>
        <button className={view === 'parcours' ? 'active' : ''} onClick={() => setView('parcours')}
          aria-current={view === 'parcours' ? 'page' : undefined}>
          <Icon name="star" /> Mon parcours
          {selected.size > 0 && <b className="badge">{selected.size}</b>}
        </button>
      </nav>
    </div>
  )
}
