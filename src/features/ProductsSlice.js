import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


export const fetchProducts = createAsyncThunk('products/fetchProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    return response.json();
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {items: []},
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {state.items = action.payload})
  },
});

export default productsSlice.reducer;
