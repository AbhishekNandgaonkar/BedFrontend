import { useState, useEffect, useCallback, useMemo } from 'react'
import { fetchAllBeds, createBed, updateBed, deleteBed } from './api.js'
import StatsBar from './components/StatsBar.jsx'
import BedCard from './components/BedCard.jsx'
import BedListRow from './components/BedListRow.jsx'
import BedFormModal from './components/BedFormModal.jsx'
import EmptyState from './components/EmptyState.jsx'
import Toast from './components/Toast.jsx'
import LoginPage from './components/LoginPage.jsx'
import ViewSelect from './components/ViewSelect.jsx'
import SearchBar from './components/SearchBar.jsx'
import './components/LoginPage.css'
import './App.css'

const VIEW_MODE_KEY = 'bedmast_view_mode'

export default function App() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('bedmast_auth') === 'true')
  const [currentUser, setCurrentUser] = useState(() => sessionStorage.getItem('bedmast_user') || '')
  const [beds, setBeds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [modalState, setModalState] = useState({ open: false, mode: 'create', bed: null })
  const [toast, setToast] = useState(null)
  const [deletingRecno, setDeletingRecno] = useState(null)
  const [viewMode, setViewMode] = useState(() => localStorage.getItem(VIEW_MODE_KEY) || 'card')
  const [searchTerm, setSearchTerm] = useState('')

  function handleViewChange(mode) {
    setViewMode(mode)
    localStorage.setItem(VIEW_MODE_KEY, mode)
  }

  const filteredBeds = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return beds
    return beds.filter((bed) => (bed.name || '').toLowerCase().includes(term))
  }, [beds, searchTerm])

  const loadBeds = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchAllBeds()
      setBeds(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (authed) loadBeds()
  }, [authed, loadBeds])

  function handleLogin(user) {
    setCurrentUser(user)
    setAuthed(true)
  }

  function handleLogout() {
    sessionStorage.removeItem('bedmast_auth')
    sessionStorage.removeItem('bedmast_user')
    setAuthed(false)
    setCurrentUser('')
  }

  function showToast(message, kind = 'success') {
    setToast({ message, kind, id: Date.now() })
  }

  function openCreateModal() {
    setModalState({ open: true, mode: 'create', bed: null })
  }

  function openEditModal(bed) {
    setModalState({ open: true, mode: 'edit', bed })
  }

  function closeModal() {
    setModalState({ open: false, mode: 'create', bed: null })
  }

  async function handleSubmit(formValues) {
    try {
      if (modalState.mode === 'create') {
        const created = await createBed(formValues)
        setBeds((prev) => [...prev, created])
        showToast(`Bed "${created.name || created.recno}" added.`)
      } else {
        const recno = modalState.bed.recno
        const updated = await updateBed(recno, formValues)
        setBeds((prev) => prev.map((b) => (b.recno === recno ? updated : b)))
        showToast(`Bed "${updated.name || updated.recno}" updated.`)
      }
      closeModal()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  async function handleDelete(bed) {
    setDeletingRecno(bed.recno)
    try {
      await deleteBed(bed.recno)
      setBeds((prev) => prev.filter((b) => b.recno !== bed.recno))
      showToast(`Bed "${bed.name || bed.recno}" deleted.`)
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setDeletingRecno(null)
    }
  }

  if (!authed) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">⛁</span>
            <div>
              <h1>Bedmast</h1>
              <p className="brand-sub">Field &amp; bed record keeper</p>
            </div>
          </div>
          <div className="topbar-actions">
            {currentUser && <span className="topbar-user">Signed in as <strong>{currentUser}</strong></span>}
            <button className="btn btn-primary" onClick={openCreateModal}>
              + New bed
            </button>
            <button className="btn btn-ghost" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="content">
        <StatsBar beds={beds} loading={loading} />

        {!error && !loading && beds.length > 0 && (
          <div className="toolbar">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              resultCount={filteredBeds.length}
              totalCount={beds.length}
            />
            <ViewSelect value={viewMode} onChange={handleViewChange} />
          </div>
        )}

        {error && (
          <div className="banner banner-error">
            <strong>Couldn't reach the API.</strong> {error}
            <button className="btn btn-ghost btn-small" onClick={loadBeds}>Retry</button>
          </div>
        )}

        {!error && loading && (
          <div className="loading-grid" aria-busy="true" aria-label="Loading beds">
            {[0, 1, 2].map((i) => (
              <div className="skeleton-card" key={i} />
            ))}
          </div>
        )}

        {!error && !loading && beds.length === 0 && (
          <EmptyState onCreate={openCreateModal} />
        )}

        {!error && !loading && beds.length > 0 && filteredBeds.length === 0 && (
          <div className="empty-state empty-state-search">
            <span className="empty-state-mark" aria-hidden="true">🔍</span>
            <h2>No beds match "{searchTerm}"</h2>
            <p>Try a different name, or clear the search to see every bed.</p>
            <button className="btn btn-ghost" onClick={() => setSearchTerm('')}>Clear search</button>
          </div>
        )}

        {!error && !loading && filteredBeds.length > 0 && viewMode === 'card' && (
          <div className="bed-grid">
            {filteredBeds.map((bed) => (
              <BedCard
                key={bed.recno}
                bed={bed}
                onEdit={() => openEditModal(bed)}
                onDelete={() => handleDelete(bed)}
                deleting={deletingRecno === bed.recno}
              />
            ))}
          </div>
        )}

        {!error && !loading && filteredBeds.length > 0 && viewMode === 'single' && (
          <div className="bed-grid bed-grid-single">
            {filteredBeds.map((bed) => (
              <BedCard
                key={bed.recno}
                bed={bed}
                onEdit={() => openEditModal(bed)}
                onDelete={() => handleDelete(bed)}
                deleting={deletingRecno === bed.recno}
              />
            ))}
          </div>
        )}

        {!error && !loading && filteredBeds.length > 0 && viewMode === 'list' && (
          <div className="bed-list" role="table" aria-label="Beds list">
            <div className="bed-row bed-row-header" role="row">
              <div role="columnheader">ID</div>
              <div role="columnheader">Name / Tenant</div>
              <div role="columnheader">Crop</div>
              <div role="columnheader">Variety</div>
              <div role="columnheader">Planted</div>
              <div role="columnheader">Size</div>
              <div role="columnheader">NPK</div>
              <div role="columnheader">pH</div>
              <div role="columnheader">Actions</div>
            </div>
            {filteredBeds.map((bed) => (
              <BedListRow
                key={bed.recno}
                bed={bed}
                onEdit={() => openEditModal(bed)}
                onDelete={() => handleDelete(bed)}
                deleting={deletingRecno === bed.recno}
              />
            ))}
          </div>
        )}
      </main>

      {modalState.open && (
        <BedFormModal
          mode={modalState.mode}
          initialBed={modalState.bed}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      )}

      {toast && (
        <Toast key={toast.id} message={toast.message} kind={toast.kind} onDone={() => setToast(null)} />
      )}
    </div>
  )
}
