import { useCallback, useEffect, useMemo, useState } from 'react'
import { getDoctors, errorMessage } from '../services/api'
import DoctorCard from '../components/DoctorCard'
import { CardSkeleton, ErrorBox, EmptyBox } from '../components/Feedback'
import useAppStore from '../stores/useAppStore'

const PER_PAGE = 6

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([])
  const [status, setStatus] = useState('loading') // loading | error | done
  const [error, setError] = useState('')

  const [search, setSearch] = useState('') // controlled input
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [sort, setSort] = useState('name')
  const [onlyFavs, setOnlyFavs] = useState(false)
  const [page, setPage] = useState(1)

  const { specialty, setSpecialty, favorites } = useAppStore()

  const load = useCallback(() => {
    setStatus('loading')
    getDoctors()
      .then((data) => {
        setDoctors(data)
        setStatus('done')
      })
      .catch((err) => {
        setError(errorMessage(err))
        setStatus('error')
      })
  }, [])

  useEffect(load, [load])

  // wait 300ms after the user stops typing before filtering
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(t)
  }, [search])

  useEffect(() => setPage(1), [debouncedSearch, specialty, sort, onlyFavs])

  const specialties = useMemo(() => ['All', ...new Set(doctors.map((d) => d.specialty))], [doctors])

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    return doctors
      .filter((d) => d.name.toLowerCase().includes(q))
      .filter((d) => specialty === 'All' || d.specialty === specialty)
      .filter((d) => !onlyFavs || favorites.includes(d.id))
      .sort((a, b) => (sort === 'rating' ? b.rating - a.rating : a.name.localeCompare(b.name)))
  }, [doctors, debouncedSearch, specialty, onlyFavs, favorites, sort])

  const pages = Math.ceil(filtered.length / PER_PAGE)
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const clearFilters = () => {
    setSearch('')
    setSpecialty('All')
    setOnlyFavs(false)
  }

  return (
    <>
      <h1 className="h3 mb-3">Find a doctor</h1>

      <div className="row g-2 mb-4">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            {specialties.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="col-6 col-md-2">
          <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Sort: name</option>
            <option value="rating">Sort: rating</option>
          </select>
        </div>
        <div className="col-md-3 d-flex align-items-center">
          <div className="form-check">
            <input
              id="favs"
              type="checkbox"
              className="form-check-input"
              checked={onlyFavs}
              onChange={(e) => setOnlyFavs(e.target.checked)}
            />
            <label htmlFor="favs" className="form-check-label">
              Favorites only
            </label>
          </div>
        </div>
      </div>

      {status === 'loading' && <CardSkeleton />}
      {status === 'error' && <ErrorBox message={error} onRetry={load} />}

      {status === 'done' && filtered.length === 0 && (
        <EmptyBox title="No doctors found" text="Try a different name or specialty.">
          <button className="btn btn-outline-primary" onClick={clearFilters}>
            Clear filters
          </button>
        </EmptyBox>
      )}

      {status === 'done' && filtered.length > 0 && (
        <>
          <div className="row g-3">
            {visible.map((d) => (
              <div className="col-md-6 col-lg-4" key={d.id}>
                <DoctorCard doctor={d} />
              </div>
            ))}
          </div>

          {pages > 1 && (
            <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
              <button className="btn btn-outline-secondary btn-sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              <span className="small">
                Page {page} of {pages}
              </span>
              <button className="btn btn-outline-secondary btn-sm" disabled={page === pages} onClick={() => setPage(page + 1)}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </>
  )
}
