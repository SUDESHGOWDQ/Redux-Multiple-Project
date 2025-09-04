import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { openModal,closeModal } from '../../features/ModalSlice'
import './Modal.css'

const Modal = () => {
	const Modal = useSelector((state) => state.modal.isOpen)
	const dispatch = useDispatch()
  return (
	<div className='modal'>
	        <h1>Modal Feature</h1>
			<button onClick={()=>dispatch(openModal())}>Open</button>
			 {Modal && <div>
			<h1>Modal is Open</h1>
			<button onClick={()=>dispatch(closeModal())}>Close</button>
		   </div>
	}
	</div>
  )
}

export default Modal