import React from 'react'

const ProductCard = ({ image, title, price }) => {
  return (
    <div className='col-md-3 mb-4'>
        <div className='card h-100 shadow-sm'>
            <img src={image} className='card-img-top p-3'/>
            <div className='card-body'>
                <h6>{title}</h6>
                <h5 className='text-primary'>${price}</h5>

                <button className='btn btn-primary'>Add to cart</button>
            </div>
        </div>
    </div>
  )
}

export default ProductCard