import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// One small global store: favorites, theme, profile and the chosen specialty filter.
const useAppStore = create(
  persist(
    (set) => ({
      favorites: [],
      theme: 'light',
      profile: { name: '', contact: '' },
      specialty: 'All',

      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
      setProfile: (profile) => set({ profile }),
      setSpecialty: (specialty) => set({ specialty }),
    }),
    {
      name: 'careslot-store',
      // the specialty filter should reset on reload, so it is not saved
      partialize: (s) => ({ favorites: s.favorites, theme: s.theme, profile: s.profile }),
    }
  )
)

export default useAppStore
