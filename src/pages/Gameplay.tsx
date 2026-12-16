import Command from '../components/Command'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { CatalogItem } from '../data/catalog'
import { NavLink, useParams } from 'react-router'
import CatalogCard from '../components/CatalogCard'

export default function Gameplay() {
  const { category } = useParams()
  const [items, setItems] = useState<CatalogItem[]>([])

  useEffect(() => {
    supabase
      .from('catalog')
      .select('*')
      .eq('category', category)
      .then(({ data }) => setItems(data ?? []))
  }, [category])

  return (
    <>
      <h1>Gameplay</h1>
      <div className="textContainer">
        <div className="paragraphdiv">
          <h2>Commands</h2>
          <p>Morph: </p>
          <p><Command text="morph (target) (username)" /></p>
          <p>Gear: </p>
          <p><Command text="gear (target) (GearId)" /></p>
          <p>Sound (play via boombox): </p>
          <p><Command text="boombox (target)" /></p>
          <p>Decal (show via memeify/protest sign (admin only)):</p>
          <p><Command text="memeify (target) (DecalId)" /></p>
          <p><Command text="protest (target)" /></p>
        </div>
      </div>
      <div id="catalog-wrapper">
        <nav className="subtabs">
          <NavLink to="/Gameplay/Gears">Gear</NavLink>
          <NavLink to="/Gameplay/Morphs">Morphs</NavLink>
          <NavLink to="/Gameplay/Decals">Decals</NavLink>
          <NavLink to="/Gameplay/Sounds">Sounds</NavLink>
        </nav>

        <div id="catalog">
          {items.length === 0 ? (
            <p className="empty">Nothing here yet.</p>
          ) : (
            items.map((item) => (
              <CatalogCard key={item.category + item.value} item={item} />
            ))
          )}
        </div>
      </div>
    </>
  )
}