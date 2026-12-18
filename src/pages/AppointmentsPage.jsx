import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { getAppointments, deleteAppointment, errorMessage } from '../services/api'
import AppointmentCard from '../components/AppointmentCard'
import { CardSkeleton, ErrorBox, EmptyBox } from '../components/Feedback'

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const searchRef = useRef(null) // uncontrolled input: we only read it when the user submits

  const load = useCallback(() => {
    setStatus('loading')
    getAppointments()
      .then((data) => {
        setAppointments(data)
        setStatus('done')
      })
      .catch((err) => {
        setError(errorMessage(err))
        setStatus('error')
      })
  }, [])

  useEffect(load, [load])

  const handleDelete = async (id) => {
    try {
      await deleteAppointment(id)
      setAppointments((list) => list.filter((a) => a.id !== id))
      toast.success('Appointment cancelled')
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setQuery(searchRef.current.value.trim().toLowerCase())
  }

  const shown = appointments
    .filter((a) => a.doctorName.toLowerCase().includes(query) || a.patientName.toLowerCase().includes(query))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">My appointments</h1>
        <Link to="/book" className="btn btn-primary btn-sm">
          New appointment
        </Link>
      </div>

      <form className="input-group mb-4" onSubmit={handleSearch}>
        <input ref={searchRef} className="form-control" placeholder="Search by doctor or patient" defaultValue="" />
        <button className="btn btn-outline-secondary">Search</button>
      </form>

      {status === 'loading' && <CardSkeleton count={3} />}
      {status === 'error' && <ErrorBox message={error} onRetry={load} />}

      {status === 'done' && shown.length === 0 && (
        <EmptyBox
          title={appointments.length === 0 ? 'No appointments yet' : 'No matching appointments'}
          text={appointments.length === 0 ? 'Book your first visit with one of our doctors.' : 'Try another name.'}
        >
          {appointments.length === 0 && (
            <Link to="/" className="btn btn-primary">
              Find a doctor
            </Link>
          )}
        </EmptyBox>
      )}

      {status === 'done' && shown.map((a) => <AppointmentCard key={a.id} appointment={a} onDelete={handleDelete} />)}
    </>
  )
}
