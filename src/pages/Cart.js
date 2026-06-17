import React from 'react'
import { FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Cart = () => {
  return (
    <div className='container mt-5'>Cart Page 

    <Link className='btn btn-light' to={"/"}>
            <FaArrowLeft style={{marginRight: '5px'}}/>
            Back</Link>
    </div>
  )
}

export default Cart