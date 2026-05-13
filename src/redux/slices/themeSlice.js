import { createSlice } from '@reduxjs/toolkit'

const getInitialTheme = () => {
  try {
    const stored = localStorage.getItem('shopedia-theme')
    if (stored) return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('shopedia-theme', theme)
}

const initialTheme = getInitialTheme()
applyTheme(initialTheme)

const initialState = {
  mode: initialTheme,
}

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      applyTheme(state.mode)
    },
    setTheme: (state, action) => {
      state.mode = action.payload
      applyTheme(state.mode)
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer
