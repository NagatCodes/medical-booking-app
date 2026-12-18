import { createBrowserRouter } from 'react-router-dom'
import App from '../App'

// Data mode router. Every page is lazy loaded so the first bundle stays small.
const page = (load) => ({
  lazy: async () => ({ Component: (await load()).default }),
})

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, ...page(() => import('../pages/DoctorsPage')) },
      { path: 'doctors/:id', ...page(() => import('../pages/DoctorDetailsPage')) },
      { path: 'book', ...page(() => import('../pages/BookAppointmentPage')) },
      { path: 'appointments', ...page(() => import('../pages/AppointmentsPage')) },
      { path: 'appointments/:id/edit', ...page(() => import('../pages/BookAppointmentPage')) },
      { path: 'profile', ...page(() => import('../pages/ProfilePage')) },
      { path: '*', ...page(() => import('../pages/NotFoundPage')) },
    ],
  },
], {
  // keeps routes working when the app is served from a sub-path
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
})

export default router
