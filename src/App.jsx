import React from 'react'
import './App.css'

import Counter from './Component/Counter/Counter.jsx'
import Modal from './Component/Modal/Modal.jsx'
import Todo from './Component/Todo/Todo.jsx'
import Products from './Component/Products/Products.jsx';
import Cart from './Component/Cart/Cart.jsx';



const App = () => {

	return (
		<div className='App'>
			<Counter />
			<br/>
			<Modal />
			<br/>
			<Todo />
			<br/>
			<Products />
			<Cart />
		</div>
	);
}

export default App