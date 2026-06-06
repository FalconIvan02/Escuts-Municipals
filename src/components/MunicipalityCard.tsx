import { MUNICIPALITIES } from '../assets/data'
import './MunicipalityCard.css'

const WIKI_THUMB = (file: string, w = 120) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${w}`

const FALLBACK_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='58' viewBox='0 0 48 58'%3E%3Crect width='48' height='58' rx='3' fill='%23e8e0cc'/%3E%3Ctext x='24' y='34' font-size='22' text-anchor='middle' fill='%23b8942e'%3E⚜%3C/text%3E%3C/svg%3E"

interface Props {
  municipality: typeof MUNICIPALITIES[number]
  isActive: boolean
  onClick: () => void
}

export default function MunicipalityCard({ municipality, isActive, onClick }: Props) {
  return (
    <button
      type="button"
      className={`mcard ${isActive ? 'mcard--active' : ''}`}
      onClick={onClick}
      title={municipality.name}
    >
      <div className="mcard__thumb">
        <img
          src={WIKI_THUMB(municipality.file)}
          alt={`Escut de ${municipality.name}`}
          loading="lazy"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).src = FALLBACK_SVG
          }}
        />
      </div>
      <span className="mcard__name">{municipality.name}</span>
      <span className="mcard__comarca">{municipality.comarca}</span>
    </button>
  )
}
