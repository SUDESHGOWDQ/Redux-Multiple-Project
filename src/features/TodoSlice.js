import { createSlice } from "@reduxjs/toolkit";

export const TodoSlice = createSlice({
	name: 'todo',
	initialState: {Todo: []},
	reducers: {
		addTodo : (state, action) => {state.Todo.push({id:action.payload.id,title: action.payload.title})},
		removeTodo : (state) => {state.Todo.pop()},
	}
})

export const {addTodo, removeTodo} = TodoSlice.actions
export default TodoSlice.reducer