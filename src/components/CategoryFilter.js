import React from 'react'

const CategoryFilter = () => {
  return (
    <div className='container mt-3'>
        <div className='d-flex flex-wrap gap-2'>
            <button className='btn btn-primary'>All</button>
            <button className='btn btn-outline-primary'>Electronics</button>
            <button className='btn btn-outline-primary'>Gadgets</button>
            <button className='btn btn-outline-primary'>Men</button>
            <button className='btn btn-outline-primary'>Women</button>
        </div>
    </div>
  )
}

export default CategoryFilter