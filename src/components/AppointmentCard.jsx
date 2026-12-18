import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function AppointmentCard({ appointment, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const a = appointment

  const handleDelete = async () => {
    setBusy(true)
    await onDelete(a.id)
    setBusy(false) // only matters if the delete failed and the card is still here
    setConfirming(false)
  }

  return (
    <div className="card mb-3">
      <div className="card-body d-md-flex justify-content-between align-items-center">
        <div className="mb-3 mb-md-0">
          <h2 className="h6 mb-1">
            {a.doctorName} <span className="badge text-bg-primary ms-1">{a.specialty}</span>
          </h2>
          <div>
            {a.date} at {a.time}
          </div>
          <div className="small text-body-secondary">
            For {a.patientName} ({a.contact})
          </div>
          {a.note && <div className="small fst-italic mt-1">"{a.note}"</div>}
        </div>

        {confirming ? (
          <div className="d-flex align-items-center gap-2">
            <span className="small">Cancel this appointment?</span>
            <button className="btn btn-sm btn-danger" onClick={handleDelete} disabled={busy}>
              {busy ? 'Cancelling...' : 'Yes, cancel'}
            </button>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setConfirming(false)}>
              Keep it
            </button>
          </div>
        ) : (
          <div className="d-flex gap-2">
            <Link to={`/appointments/${a.id}/edit`} className="btn btn-sm btn-outline-primary">
              Reschedule
            </Link>
            <button className="btn btn-sm btn-outline-danger" onClick={() => setConfirming(true)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
