import { useEffect, useState } from 'react'
import { MUNICIPALITIES } from '../assets/data.ts'
import MunicipalMap from './MunicipalMap'
import './DetailPanel.css'

const WIKI_THUMB = (file: string, w = 260) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${w}`
const WIKI_PAGE = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${file}`

const FALLBACK_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='120' viewBox='0 0 100 120'%3E%3Crect width='100' height='120' rx='4' fill='%23e8e0cc'/%3E%3Ctext x='50' y='68' font-size='42' text-anchor='middle' fill='%23b8942e'%3E⚜%3C/text%3E%3C/svg%3E"

interface WikiSummary {
  extract: string
  population?: number
  area?: number
  wikiUrl?: string
}

const wikiCache: Record<string, WikiSummary> = {}

async function fetchWikiSummary(slug: string, name: string): Promise<WikiSummary> {
  if (wikiCache[slug]) return wikiCache[slug]

  const candidates = [
    `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`,
    `https://ca.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`,
  ]

  for (const url of candidates) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'EscutsMunicipals/1.0' } })
      if (!res.ok) continue
      const data = await res.json()
      if (!data.extract || data.type === 'disambiguation') continue

      let population: number | undefined
      let area: number | undefined
      try {
        const lang = url.includes('es.wikipedia') ? 'es' : 'ca'
        const actionUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encodeURIComponent(slug)}&format=json&origin=*`
        const ar = await fetch(actionUrl)
        const ad = await ar.json()
        const pages = Object.values(ad?.query?.pages ?? {}) as any[]
        const wikitext: string = pages[0]?.revisions?.[0]?.slots?.main?.['*'] ?? ''
        const popMatch = wikitext.match(/\|\s*(?:población|poblacion|hab\.|habitants)\s*=\s*([\d.,]+)/i)
        const areaMatch = wikitext.match(/\|\s*(?:superficie|àrea|area)\s*=\s*([\d.,]+)/i)
        if (popMatch) population = parseInt(popMatch[1].replace(/[.,]/g, '').substring(0, 7))
        if (areaMatch) area = parseFloat(areaMatch[1].replace(',', '.'))
      } catch {
        // ignore infobox errors
      }

      const summary: WikiSummary = {
        extract: data.extract,
        wikiUrl: data.content_urls?.desktop?.page,
        population,
        area,
      }
      wikiCache[slug] = summary
      return summary
    } catch {
      continue
    }
  }

  const fallback: WikiSummary = {
    extract: `${name} és un municipi de Catalunya. Podeu trobar més informació a la Wikipedia.`,
  }
  wikiCache[slug] = fallback
  return fallback
}

interface Props {
  municipality: typeof MUNICIPALITIES[number]
  onClose: () => void
}

export default function DetailPanel({ municipality, onClose }: Props) {
  const [wiki, setWiki] = useState<WikiSummary | null>(null)
  const [wikiLoading, setWikiLoading] = useState(true)
  const [imgError, setImgError] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    setWiki(null)
    setWikiLoading(true)
    setImgError(false)
    setExpanded(false)

    fetchWikiSummary(municipality.wikipedia, municipality.name)
      .then((data) => { setWiki(data); setWikiLoading(false) })
      .catch(() => { setWikiLoading(false) })
  }, [municipality.name])

  const extract = wiki?.extract ?? ''
  const sentences = extract.split(/(?<=[.!?])\s+/)
  const preview = sentences.slice(0, 3).join(' ')
  const rest = sentences.slice(3).join(' ')

  return (
    <div className="dp" role="region" aria-label={`Detalls de ${municipality.name}`}>

      <div className="dp__header">
        <div className="dp__coat-wrap">
          <img
            className="dp__coat"
            src={imgError ? FALLBACK_SVG : WIKI_THUMB(municipality.file)}
            alt={`Escut de ${municipality.name}`}
            onError={() => setImgError(true)}
          />
        </div>

        <div className="dp__meta">
          <h2 className="dp__name">{municipality.name}</h2>
          <p className="dp__comarca-label">{municipality.comarca}</p>

          <div className="dp__badges">
            <span className="dp__badge dp__badge--comarca">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              {municipality.comarca}
            </span>
            <span className="dp__badge dp__badge--prov">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="9" width="18" height="12" rx="2"/>
                <path d="M9 21V9l3-6 3 6v12"/>
              </svg>
              Prov. Barcelona
            </span>
            <span className="dp__badge dp__badge--coords">
              {municipality.lat.toFixed(4)}°N · {Math.abs(municipality.lng).toFixed(4)}°{municipality.lng < 0 ? 'W' : 'E'}
            </span>
          </div>

          {(wiki?.population || wiki?.area) && (
            <div className="dp__stats">
              {wiki?.population && (
                <div className="dp__stat">
                  <span className="dp__stat-label">Habitants</span>
                  <span className="dp__stat-value">{wiki.population.toLocaleString('ca-ES')}</span>
                </div>
              )}
              {wiki?.area && (
                <div className="dp__stat">
                  <span className="dp__stat-label">Superfície</span>
                  <span className="dp__stat-value">{wiki.area.toFixed(1)} km²</span>
                </div>
              )}
            </div>
          )}
        </div>

        <button type="button" className="dp__close" onClick={onClose} aria-label="Tancar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <div className="dp__wiki">
        <div className="dp__wiki-source">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
          </svg>
          Font: Wikipedia
        </div>

        {wikiLoading ? (
          <div className="dp__loading">
            <span className="dp__spinner" aria-hidden="true" />
            Carregant informació de Wikipedia...
          </div>
        ) : (
          <div className="dp__extract" aria-live="polite">
            <p>{preview}</p>
            {rest && !expanded && (
              <button type="button" className="dp__expand-btn" onClick={() => setExpanded(true)}>
                Llegir més ↓
              </button>
            )}
            {rest && expanded && (
              <>
                <p>{rest}</p>
                <button type="button" className="dp__expand-btn" onClick={() => setExpanded(false)}>
                  Llegir menys ↑
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="dp__map-label">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
          <line x1="8" y1="2" x2="8" y2="18"/>
          <line x1="16" y1="6" x2="16" y2="22"/>
        </svg>
        Localització — OpenStreetMap
      </div>

      <MunicipalMap name={municipality.name} lat={municipality.lat} lng={municipality.lng} />

      <div className="dp__footer">
        <a href={WIKI_PAGE(municipality.file)} target="_blank" rel="noreferrer" className="dp__link">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Wikimedia Commons
        </a>
        {wiki?.wikiUrl && (
          <a href={wiki.wikiUrl} target="_blank" rel="noreferrer" className="dp__link">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
            </svg>
            Wikipedia
          </a>
        )}
      </div>
    </div>
  )
}