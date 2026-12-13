import { createContext, useContext } from 'react'
import { DEFAULT_SETTINGS, type Settings } from '../lib/db/progress'

export const SettingsContext = createContext<Settings>(DEFAULT_SETTINGS)
export const useAppSettings = () => useContext(SettingsContext)
