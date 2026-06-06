import { useMemo, useRef, useState } from 'react'
import { MUNICIPALITIES } from './assets/data'
import MunicipalityCard from './components/MunicipalityCard'
import DetailPanel from './components/DetailPanel'
import './App.css'

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export default function App() {
  const [search, setSearch] = useState('')
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const q = normalize(search.trim())
    if (!q) return MUNICIPALITIES
    return MUNICIPALITIES.filter(
      (m) => normalize(m.name).includes(q) || normalize(m.comarca).includes(q)
    )
  }, [search])

  const activeMunicipality = activeIdx !== null ? MUNICIPALITIES[activeIdx] : null

  function handleSelect(globalIdx: number) {
    setActiveIdx(globalIdx)
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 50)
  }

  function handleClose() {
    setActiveIdx(null)
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-rule" aria-hidden="true" />
        <h1 className="app__title">Escuts Municipals</h1>
        <p className="app__subtitle">Província de Barcelona &amp; Catalunya</p>
      </header>

      <div className="app__search-wrap">
        <svg className="app__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          type="text"
          className="app__search"
          placeholder="Cerca un municipi o comarca... (ex: Sabadell, Maresme)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoComplete="off"
        />
        {search && (
          <button
            type="button"
            className="app__search-clear"
            onClick={() => setSearch('')}
            aria-label="Esborrar cerca"
          >
            ×
          </button>
        )}
      </div>

      <div className="app__stats">
        <strong>{filtered.length}</strong> municipi{filtered.length !== 1 ? 's' : ''}
        {search && (
          <span className="app__stats-filter"> filtrats per «{search}»</span>
        )}
      </div>

      {activeMunicipality && (
        <div ref={detailRef} className="app__detail">
          <DetailPanel municipality={activeMunicipality} onClose={handleClose} />
        </div>
      )}

      <section aria-label="Llista de municipis">
        <p className="app__section-label">
          {search ? `Resultats per "${search}"` : 'Tots els municipis'}
        </p>

        {filtered.length === 0 ? (
          <p className="app__empty">Cap municipi trobat per «{search}».</p>
        ) : (
          <div className="app__grid">
            {filtered.map((m) => {
              const globalIdx = MUNICIPALITIES.indexOf(m)
              return (
                <MunicipalityCard
                  key={m.name}
                  municipality={m}
                  isActive={activeIdx === globalIdx}
                  onClick={() => handleSelect(globalIdx)}
                />
              )
            })}
          </div>
        )}
      </section>

      <div className="app__ornament" aria-hidden="true">⸻ ✦ ⸻</div>
    </div>
  )
}