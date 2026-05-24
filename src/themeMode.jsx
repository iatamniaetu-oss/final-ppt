import { createContext, useContext } from 'react'

export const ThemeModeContext = createContext('night')

export function useThemeMode() {
  return useContext(ThemeModeContext)
}