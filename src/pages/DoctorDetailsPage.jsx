import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getDoctor, errorMessage } from '../services/api'
import { ErrorBox } from '../components/Feedback'
import useAppStore from '../stores/useAppStore'

export default function DoctorDetailsPage() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)
  const [error, setError] = useState('')
  const isFav = useAppStore((s) => s.favorites.includes(Number(id)))
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)

  useEffect(() => {
    setDoctor(null)
    setError('')
    getDoctor(id).then(setDoctor).catch((err) => setError(errorMessage(err)))
  }, [id])

  if (error)
    return (
      <>
        <ErrorBox message={error} />
        <Link to="/">Back to doctors</Link>
      </>
    )
  if (!doctor) return <div className="skeleton" style={{ height: 260 }} />

  return (
    <div className="card">
      <div className="card-body">
        <Link to="/" className="small">
          &larr; All doctors
        </Link>
        <div className="d-sm-flex gap-4 mt-3">
          <img className="avatar avatar-lg mb-3" src={doctor.image} alt={doctor.name} />
          <div>
            <h1 className="h3">{doctor.name}</h1>
            <span className="badge text-bg-primary">{doctor.specialty}</span>
            <p className="mt-3">{doctor.description}</p>
            <p className="mb-1">
              <strong>Working days:</strong> {doctor.days.join(', ')}
            </p>
            <p className="mb-1">
              <strong>Rating:</strong> {doctor.rating} / 5
            </p>
            <div className="mt-3">
              <strong>Sample slots</strong>
              <div className="mt-1">
                {doctor.slots.map((s) => (
                  <span className="slot" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Link to={`/book?doctorId=${doctor.id}`} className="btn btn-primary">
                Book with this doctor
              </Link>
              <button className="btn btn-outline-secondary" onClick={() => toggleFavorite(doctor.id)}>
                {isFav ? 'Remove favorite' : 'Add to favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
