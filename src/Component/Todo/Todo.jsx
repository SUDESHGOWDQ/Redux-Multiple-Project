import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, removeTodo } from '../../features/TodoSlice'
import './Todo.css'

const Todo = () => {
	const [data,setData] = useState("")
	const Todo = useSelector((state) => state.todo.Todo)
	const dispatch = useDispatch()

	function handleAdd(){
		dispatch(addTodo({id:Todo.length + 1, title: data }));
		setData("");
	}

	function handleRemove(item){
		dispatch(removeTodo({ title: item.title }));
	}


	return (
		   <div className="todo-container">
			   <h1>Todo App</h1>
			   <div className="todo-input-row">
				   <input type="text" placeholder="Add Data" value={data} onChange={(e) => setData(e.target.value)} />
				   <button onClick={handleAdd}>Add</button>
			   </div>
			   <div className="todo-list">
				   {Todo.map((item, index) => (
					   <div key={index} className="todo-item">
					       <h3>{item.id}</h3>
						   <h3>{item.title}</h3>
						   <button onClick={() => handleRemove(item.id)}>Remove</button>
					   </div>
				   ))}
			   </div>
		   </div>
	)
}

export default Todo