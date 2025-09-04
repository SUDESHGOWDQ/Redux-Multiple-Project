import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment, decrement } from '../../features/CounterSlice'
import './Counter.css'

const Counter = () => {
	const Count = useSelector((state) => state.counter.count)
	const dispatch = useDispatch()
  return (
	<div className='counter'>
	   <h1>Counter : {Count}</h1>
	   <button onClick={() => dispatch(increment())}>Increment</button>
	   <button onClick={() => dispatch(decrement())}>Decrement</button>
	</div>
  )
}

export default Counter