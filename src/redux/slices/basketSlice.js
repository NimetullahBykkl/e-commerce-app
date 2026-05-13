import { createSlice } from '@reduxjs/toolkit'

const getBasketFromStorage = () => {
  try {
    const stored = localStorage.getItem('shopedia-basket')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const saveBasketToStorage = (basket) => {
  try {
    localStorage.setItem('shopedia-basket', JSON.stringify(basket))
  } catch {
    // localStorage kullanılamıyorsa sessizce geç
  }
}

const calcTotal = (products) =>
  products.reduce((acc, p) => acc + p.price * p.count, 0)

const initialState = {
  products: getBasketFromStorage(),
  drawer: false,
  totalAmount: calcTotal(getBasketFromStorage()),
}

export const basketSlice = createSlice({
  name: 'basket',
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      const { count = 1, ...rest } = action.payload
      // count en az 1 olmalı
      const safeCount = Math.max(1, Number(count))
      const existing = state.products.find((p) => p.id === rest.id)

      if (existing) {
        existing.count += safeCount
      } else {
        state.products.push({ ...rest, count: safeCount })
      }

      saveBasketToStorage(state.products)
      state.totalAmount = calcTotal(state.products)
    },

    removeFromBasket: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload)
      saveBasketToStorage(state.products)
      state.totalAmount = calcTotal(state.products)
    },

    updateCount: (state, action) => {
      const { id, count } = action.payload
      const product = state.products.find((p) => p.id === id)
      if (product) {
        if (count <= 0) {
          state.products = state.products.filter((p) => p.id !== id)
        } else {
          product.count = count
        }
      }
      saveBasketToStorage(state.products)
      state.totalAmount = calcTotal(state.products)
    },

    clearBasket: (state) => {
      state.products = []
      state.totalAmount = 0
      saveBasketToStorage([])
    },

    setDrawer: (state, action) => {
      // boolean ile veya toggle olarak çalışabilir
      state.drawer = action.payload !== undefined ? action.payload : !state.drawer
    },

    calculateBasket: (state) => {
      state.totalAmount = calcTotal(state.products)
    },
  },
})

export const {
  addToBasket,
  removeFromBasket,
  updateCount,
  clearBasket,
  setDrawer,
  calculateBasket,
} = basketSlice.actions

export default basketSlice.reducer
