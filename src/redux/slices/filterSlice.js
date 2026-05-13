import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  searchQuery: '',
  selectedCategory: 'all',
  sortBy: 'default', // 'default' | 'price-asc' | 'price-desc' | 'rating' | 'name'
}

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    resetFilters: (state) => {
      state.searchQuery = ''
      state.selectedCategory = 'all'
      state.sortBy = 'default'
    },
  },
})

export const { setSearchQuery, setSelectedCategory, setSortBy, resetFilters } = filterSlice.actions
export default filterSlice.reducer
