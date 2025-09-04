import {configureStore} from '@reduxjs/toolkit'
import counterReducer from '../features/CounterSlice'
import modalReducer from '../features/ModalSlice'
import TodoReducer from '../features/TodoSlice'
import productsReducer from '../features/ProductsSlice'
import cartReducer from '../features/CartSlice'


export const store = configureStore({
	reducer: {
		counter: counterReducer,
		modal: modalReducer,
		todo: TodoReducer,
		products: productsReducer,
		cart: cartReducer,
	},
})