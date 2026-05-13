import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

const initialState = {
    products:[],
    selectedProduct: {},
    loading: false
}

const BASE_URL = "https://fakestoreapi.com"

// export const getAllProduct = createAsyncThunk("getAllProduct", async() =>{
//   const response = await axios.get(`${BASE_URL}/products`)
//   return response.data;
// })
export const getAllProduct = createAsyncThunk("getAllProduct", async () => {
  try {
    const response = await axios.get(`${BASE_URL}/products`);
    console.log("API Yanıtı:", response.data); // Gelen veriyi kontrol et
    return response.data;
  } catch (error) {
    console.error("API Hatası:", error);
    throw error;
  }
});



export const productSlice = createSlice({
    name: "product",
    initialState,
    reducers:{
      setSelectedProduct : (state, action)=>{
        state.selectedProduct = action.payload
      }
    },
    extraReducers: (builder)=> {
        builder.addCase(getAllProduct.pending , (state)=>{
            state.loading= true
        })
        builder.addCase(getAllProduct.fulfilled, (state, action)=>{
            state.loading = false;
            state.products = action.payload
        })
    }
})

export const { setSelectedProduct } = productSlice.actions

export default productSlice.reducer