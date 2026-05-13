import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE_URL = 'https://fakestoreapi.com'

export const getAllProducts = createAsyncThunk(
  'product/getAllProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/products`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const getCategories = createAsyncThunk(
  'product/getCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/products/categories`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

const initialState = {
  products: [],
  categories: [],
  selectedProduct: null,
  loading: false,
  categoriesLoading: false,
  error: null,
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // getAllProducts
    builder
      .addCase(getAllProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Ürünler yüklenirken bir hata oluştu.'
      })

    // getCategories
    builder
      .addCase(getCategories.pending, (state) => {
        state.categoriesLoading = true
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false
        state.categories = action.payload
      })
      .addCase(getCategories.rejected, (state) => {
        state.categoriesLoading = false
      })
  },
})

export const { setSelectedProduct, clearSelectedProduct, clearError } = productSlice.actions
export default productSlice.reducer
