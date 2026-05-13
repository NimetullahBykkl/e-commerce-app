import { configureStore } from '@reduxjs/toolkit'
import productReducer from './slices/productSlice'
import basketReducer from './slices/basketSlice'
import themeReducer from './slices/themeSlice'
import filterReducer from './slices/filterSlice'

export const store = configureStore({
  reducer: {
    product: productReducer,
    basket: basketReducer,
    theme: themeReducer,
    filter: filterReducer,
  },
})
