import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'

const Navbar = () => {
  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-primary'>
        <div className='container'>
            <Link className='navbar-brand' to={"/"}>My Store</Link>
            <Link className='btn btn-light' to={"/cart"}>
            <FaShoppingCart style={{marginRight: '5px'}}/>
            Cart (0)</Link>
        </div>
    </nav>
  )
}

export default Navbar