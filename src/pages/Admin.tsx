import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import type { CatalogItem } from '../data/catalog'
import './Admin.css'

export default function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const navigate = useNavigate()

  // form
  const [name, setName] = useState('')
  const [value, setValue] = useState('')
  const [category, setCategory] = useState<CatalogItem['category']>('Gears')
  const [description, setDescription] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)

  // editing
  const [editingId, setEditingId] = useState<number | null>(null)
  const [currentImage, setCurrentImage] = useState<string | null>(null)

  // page
  const [items, setItems] = useState<CatalogItem[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    loadItems()
  }, [])

  async function loadItems() {
    const { data } = await supabase
      .from('catalog')
      .select('*')
      .order('created_at', { ascending: false })
    setItems(data ?? [])
  }

  async function logout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  function resetForm(form?: HTMLFormElement) {
    setName('')
    setValue('')
    setCategory('Gears')
    setDescription('')
    setImageFile(null)
    setEditingId(null)
    setCurrentImage(null)
    form?.reset()
  }

  function startEdit(item: CatalogItem) {
    setEditingId(item.id ?? null)
    setName(item.name)
    setValue(item.value)
    setCategory(item.category)
    setDescription(item.description ?? '')
    setCurrentImage(item.image ?? null)
    setImageFile(null)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    setError('')
    setBusy(true)

    // 1. a new file was picked → upload it
    let imageUrl = currentImage
    if (imageFile) {
      const path = `${category}/${Date.now()}-${imageFile.name}`
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(path, imageFile)

      if (uploadError) {
        setError(uploadError.message)
        setBusy(false)
        return
      }
      imageUrl = supabase.storage.from('images').getPublicUrl(path).data.publicUrl
    }

    // 2. still no image → ask Roblox for one
    if (!imageUrl && category !== 'Sounds') {
      const { data } = await supabase.functions.invoke('thumb-roblox', {
        body: { category, value },
      })
      imageUrl = data?.imageUrl ?? null
    }

    // 3. save the item
    const row = {
      name,
      value,
      category,
      description: description || null,
      image: imageUrl,
    }

    const { error: saveError } = editingId
      ? await supabase.from('catalog').update(row).eq('id', editingId)
      : await supabase.from('catalog').insert(row)

    setBusy(false)

    if (saveError) {
      setError(saveError.message)
      return
    }

    resetForm(form)
    loadItems()
  }

  async function handleDelete(id?: number) {
    if (!id || !confirm('Delete this item?')) return
    const { error } = await supabase.from('catalog').delete().eq('id', id)
    if (error) setError(error.message)
    if (id === editingId) resetForm()
    loadItems()
  }

  if (session === undefined) return <p>Loading…</p>
  if (session === null) return <Navigate to="/login" replace />

  return (
    <div className="admin">
      <h1>Admin panel</h1>
      <p>Logged in as {session.user.email}</p>
      <button onClick={logout}>Log out</button>

      <h2>{editingId ? `Editing: ${name}` : 'Add item'}</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" required
          value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="value">ID / username</label>
        <input id="value" type="text" required
          value={value} onChange={(e) => setValue(e.target.value)} />

        <label htmlFor="description">Description (one point per line)</label>
        <textarea id="description"
          value={description} onChange={(e) => setDescription(e.target.value)} />

        <label htmlFor="category">Category</label>
        <select id="category" value={category}
          onChange={(e) => setCategory(e.target.value as CatalogItem['category'])}>
          <option value="Morphs">Morphs</option>
          <option value="Gears">Gears</option>
          <option value="Decals">Decals</option>
          <option value="Sounds">Sounds</option>
        </select>

        <label htmlFor="image">
          Image {category !== 'Sounds' && '(optional, taken from Roblox if empty)'}
        </label>
        <input id="image" type="file" accept=".png, .jpg, .jpeg, .webp, .gif"
          onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />

        {imageFile ? (
          <img src={URL.createObjectURL(imageFile)} alt="Preview" width={150} />
        ) : (
          currentImage && <img src={currentImage} alt="Current" width={150} />
        )}

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={busy}>
          {busy ? 'Saving…' : editingId ? 'Save changes' : 'Add'}
        </button>

        {editingId && (
          <button type="button" className="secondary"
            onClick={(e) => resetForm(e.currentTarget.form ?? undefined)}>
            Cancel editing
          </button>
        )}
      </form>

      <h2>All items ({items.length})</h2>
      <ul className="admin-list">
        {items.map((item) => (
          <li key={item.id} className={item.id === editingId ? 'editing' : ''}>
            {item.image && <img src={item.image} alt="" width={40} />}
            <strong>{item.name}</strong> · {item.category} · {item.value}
            <div className="row-buttons">
              <button onClick={() => startEdit(item)}>Edit</button>
              <button className="danger" onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}