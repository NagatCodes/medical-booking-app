import { Link } from 'react-router-dom'
import useAppStore from '../stores/useAppStore'

export default function DoctorCard({ doctor }) {
  const isFav = useAppStore((s) => s.favorites.includes(doctor.id))
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)

  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex gap-3 align-items-start mb-2">
          <img className="avatar" src={doctor.image} alt={doctor.name} />
          <div className="flex-grow-1">
            <h2 className="h6 mb-1">{doctor.name}</h2>
            <span className="badge text-bg-primary">{doctor.specialty}</span>
            <div className="small text-body-secondary mt-1">Rating {doctor.rating}</div>
          </div>
          <button
            className="fav-btn"
            onClick={() => toggleFavorite(doctor.id)}
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFav ? '\u2665' : '\u2661'}
          </button>
        </div>
        <p className="small flex-grow-1">{doctor.description}</p>
        <div className="small text-body-secondary mb-2">Works: {doctor.days.join(', ')}</div>
        <div className="d-flex gap-2">
          <Link to={`/doctors/${doctor.id}`} className="btn btn-sm btn-outline-primary">
            Details
          </Link>
          <Link to={`/book?doctorId=${doctor.id}`} className="btn btn-sm btn-primary">
            Book
          </Link>
        </div>
      </div>
    </div>
  )
}
