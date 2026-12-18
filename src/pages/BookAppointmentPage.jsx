import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  getDoctors,
  getAppointment,
  createAppointment,
  updateAppointment,
  errorMessage,
} from '../services/api'
import { ErrorBox } from '../components/Feedback'
import useAppStore from '../stores/useAppStore'

const today = new Date().toISOString().slice(0, 10)
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRe = /^\+?[0-9\s-]{8,15}$/

// The same page is used for booking (/book) and rescheduling (/appointments/:id/edit)
export default function BookAppointmentPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const profile = useAppStore((s) => s.profile)

  const [doctors, setDoctors] = useState([])
  const [loadError, setLoadError] = useState('')
  const [loading, setLoading] = useState(true)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      patientName: profile.name,
      contact: profile.contact,
      doctorId: searchParams.get('doctorId') || '',
      date: '',
      time: '',
      note: '',
    },
  })

  useEffect(() => {
    const requests = [getDoctors()]
    if (isEdit) requests.push(getAppointment(id))
    Promise.all(requests)
      .then(([docs, appointment]) => {
        setDoctors(docs)
        if (appointment) reset(appointment)
      })
      .catch((err) => setLoadError(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [id, isEdit, reset])

  const selectedId = watch('doctorId')
  const selectedTime = watch('time')
  const doctor = doctors.find((d) => String(d.id) === String(selectedId))
  const slots = doctor ? [...doctor.slots] : []
  if (selectedTime && doctor && !slots.includes(selectedTime)) slots.push(selectedTime)

  const onSubmit = async (values) => {
    const payload = {
      ...values,
      patientName: values.patientName.trim(),
      doctorName: doctor.name,
      specialty: doctor.specialty,
    }
    try {
      if (isEdit) {
        await updateAppointment(id, payload)
        toast.success('Appointment rescheduled')
      } else {
        await createAppointment(payload)
        toast.success('Appointment booked')
      }
      navigate('/appointments')
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }

  if (loading) return <div className="skeleton" style={{ height: 380 }} />
  if (loadError) return <ErrorBox message={loadError} />

  const field = (name) => `form-control ${errors[name] ? 'is-invalid' : ''}`

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7">
        <h1 className="h3 mb-3">{isEdit ? 'Reschedule appointment' : 'Book an appointment'}</h1>
        <form className="card card-body" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label className="form-label" htmlFor="patientName">Patient name</label>
            <input
              id="patientName"
              className={field('patientName')}
              {...register('patientName', {
                required: 'Please enter the patient name',
                minLength: { value: 3, message: 'Name must be at least 3 characters' },
              })}
            />
            <div className="invalid-feedback">{errors.patientName?.message}</div>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="contact">Email or phone</label>
            <input
              id="contact"
              className={field('contact')}
              {...register('contact', {
                required: 'Please enter an email or phone number',
                validate: (v) => emailRe.test(v) || phoneRe.test(v) || 'Enter a valid email or phone number',
              })}
            />
            <div className="invalid-feedback">{errors.contact?.message}</div>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="doctorId">Doctor</label>
            <select
              id="doctorId"
              className={field('doctorId').replace('form-control', 'form-select')}
              {...register('doctorId', { required: 'Choose a doctor' })}
            >
              <option value="">Select a doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} - {d.specialty}
                </option>
              ))}
            </select>
            <div className="invalid-feedback">{errors.doctorId?.message}</div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label" htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                min={today}
                className={field('date')}
                {...register('date', {
                  required: 'Pick a date',
                  validate: (v) => v >= today || 'The date cannot be in the past',
                })}
              />
              <div className="invalid-feedback">{errors.date?.message}</div>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" htmlFor="time">Time</label>
              <select
                id="time"
                disabled={!doctor}
                className={field('time').replace('form-control', 'form-select')}
                {...register('time', { required: 'Pick a time slot' })}
              >
                <option value="">{doctor ? 'Select a time' : 'Choose a doctor first'}</option>
                {slots.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <div className="invalid-feedback">{errors.time?.message}</div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="note">Note (optional)</label>
            <textarea
              id="note"
              rows="3"
              className={field('note')}
              {...register('note', { maxLength: { value: 200, message: 'Keep the note under 200 characters' } })}
            />
            <div className="invalid-feedback">{errors.note?.message}</div>
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : isEdit ? 'Save changes' : 'Book appointment'}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
