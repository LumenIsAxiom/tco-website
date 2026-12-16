import { Link } from 'react-router'
import type { CatalogItem } from '../data/catalog'
import CopyButton from './copy-btn'
import Icon from '../assets/Game_icon.webp'

export default function CatalogCard({ item }: { item: CatalogItem }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <Link className="info-btn" to={`/Gameplay/${item.category}/${item.value}`}>
        ···
      </Link>
      <img src={item.image ?? Icon} alt={item.name} />

      <div className="card-buttons">
        {item.category === 'Sounds' && (
          <a
            className="listen-btn"
            href={`https://create.roblox.com/store/asset/${item.value}`}
            target="_blank"
            rel="noreferrer"
          >
            ▶ Listen
          </a>
        )}
        <CopyButton text={item.value} />
      </div>
    </div>
  )
}