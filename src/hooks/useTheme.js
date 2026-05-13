import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../redux/slices/themeSlice'

export const useTheme = () => {
  const dispatch = useDispatch()
  const mode = useSelector((state) => state.theme.mode)

  return {
    mode,
    isDark: mode === 'dark',
    toggle: () => dispatch(toggleTheme()),
  }
}
