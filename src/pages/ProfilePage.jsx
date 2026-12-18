import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import useAppStore from '../stores/useAppStore'

export default function ProfilePage() {
  const { profile, setProfile, theme, toggleTheme, favorites } = useAppStore()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: profile })

  const onSubmit = (values) => {
    setProfile(values)
    toast.success('Profile saved')
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-6">
        <h1 className="h3 mb-3">Profile</h1>
        <p className="text-body-secondary">These details pre-fill the booking form.</p>

        <form className="card card-body mb-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label className="form-label" htmlFor="name">Full name</label>
            <input
              id="name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              {...register('name', { required: 'Name is required', minLength: { value: 3, message: 'At least 3 characters' } })}
            />
            <div className="invalid-feedback">{errors.name?.message}</div>
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="pcontact">Email or phone</label>
            <input
              id="pcontact"
              className={`form-control ${errors.contact ? 'is-invalid' : ''}`}
              {...register('contact', {
                required: 'Contact is required',
                pattern: { value: /^([^\s@]+@[^\s@]+\.[^\s@]+|\+?[0-9\s-]{8,15})$/, message: 'Enter a valid email or phone number' },
              })}
            />
            <div className="invalid-feedback">{errors.contact?.message}</div>
          </div>
          <button className="btn btn-primary align-self-start">Save profile</button>
        </form>

        <div className="card card-body">
          <div className="d-flex justify-content-between align-items-center">
            <span>Theme: {theme}</span>
            <button className="btn btn-sm btn-outline-secondary" onClick={toggleTheme}>
              Switch to {theme === 'light' ? 'dark' : 'light'}
            </button>
          </div>
          <div className="small text-body-secondary mt-2">You have {favorites.length} favorite doctor(s).</div>
        </div>
      </div>
    </div>
  )
}
