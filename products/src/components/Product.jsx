import React from 'react'
import { useLocation } from 'react-router'
function Product() {
    const {state}=useLocation()
  return (
    <div className='flex flex-col sm:flex-row justify-between mt-14 '>
        <div className="w-2/2 mt-10 ">
        <img src={state?.product?.image} className='w-96 ' alt="product image" />
        </div>
        <div className='p-10 '>
            <p className='text-2xl mb-10'>{state?.product?.title}</p>
            <p className='mb-10'> {state?.product?.description}</p>
            <p className='mb-10 font-bold text-3xl'>{state?.product?.price}</p>
            <p className='mb-10 '>{state?.product?.category}</p>
        </div>
    </div>
  )
}

export default Product