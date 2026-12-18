import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import useAppStore from './stores/useAppStore'

export default function App() {
  const theme = useAppStore((s) => s.theme)

  // Bootstrap 5.3 supports dark mode through this attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
  }, [theme])

  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Outlet />
      </main>
      <footer className="container py-4 text-body-secondary small">
        CareSlot - a practice project, not a real medical service.
      </footer>
      <Toaster position="top-right" />
    </>
  )
}
