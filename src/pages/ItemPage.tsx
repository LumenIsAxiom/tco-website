import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { supabase } from '../lib/supabase'
import type { CatalogItem } from '../data/catalog'
import CopyButton from '../components/copy-btn'
import Icon from '../assets/Game_icon.webp'
import './ItemPage.css'

export default function ItemPage() {
  const { category, value } = useParams()
  const [item, setItem] = useState<CatalogItem | null | undefined>(undefined)

  useEffect(() => {
    supabase
      .from('catalog')
      .select('*')
      .eq('category', category)
      .eq('value', value)
      .maybeSingle()
      .then(({ data }) => setItem(data))
  }, [category, value])

  if (item === undefined) return <p className="wiki-status">Loading…</p>

  if (item === null) {
    return (
      <div className="wiki-status">
        <h1>Item not found</h1>
        <Link to={`/Gameplay/${category}`}>← Back to {category}</Link>
      </div>
    )
  }

  const bullets = item.description?.split('\n').filter(Boolean) ?? []

  return (
    <article className="wiki">
      <Link className="wiki-back" to={`/Gameplay/${item.category}`}>
        ← Back to {item.category}
      </Link>

      <h1 className="wiki-title">{item.name}</h1>

      <div className="wiki-body">
        <aside className="card">
          <h3>{item.name}</h3>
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
        </aside>

        <div className="wiki-main">
          {bullets.length > 0 ? (
            <ul>
              {bullets.map((line, i) => <li key={i}>{line}</li>)}
            </ul>
          ) : (
            <p className="muted">No description yet.</p>
          )}
        </div>
      </div>
    </article>
  )
}