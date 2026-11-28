 import { getSingleProduct } from '@/api/services/routemisr'
import ImageDetails from '@/app/_components/ImageDetails/imageDetails'
import React from 'react'
import ProductTabs from '@/app/_components/ProductTabs/ProductTabs'
 
import { FaShareAlt } from 'react-icons/fa'
import { FaBolt, FaCartShopping, FaRegStar, FaRotateLeft, FaShieldHalved, FaStar, FaTruck } from 'react-icons/fa6'
import { FiHeart } from 'react-icons/fi'
import RelatedProducts from '@/app/_components/RelatedProducts/RelatedProducts'
export default async function ProductDetails(props: { params: Promise<{ id: string }> }) { 
const params =await props.params
const id = params.id


const myProduct = await getSingleProduct(id)
console.log(myProduct);

  return (
   <>
  <div className="w-full md:w-[90%] mx-auto my-4 py-5 flex flex-col md:flex-row gap-6 ">
    
   <ImageDetails myProduct={myProduct}/>
    

    <div className="w-full md:w-3/4 p-5 shadow-xl rounded-xl">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold ">{myProduct?.title}</h2>
      <h3 className="my-5 font-bold text-gray-600">{myProduct?.description}</h3>

      <div className="flex flex-wrap items-center gap-x-2 mt-1">
        <div className="flex text-xl sm:text-2xl">
          {Array.from({ length: 5 }).map((_, i) =>
            i < Math.round(myProduct?.ratingsAverage ?? 0) ? (
              <FaStar key={i} className="text-yellow-400" />
            ) : (
              <FaRegStar key={i} className="text-yellow-400" />
            )
          )}
        </div>
        <p className="text-gray-600 text-base sm:text-lg">
          {myProduct?.ratingsAverage?.toFixed(1)} ({myProduct?.ratingsQuantity})
        </p>

      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-5">
        {myProduct?.priceAfterDiscount ? (
          <div className="flex flex-wrap gap-x-4 items-center">
            <span className="text-[#16A34A] font-bold text-2xl sm:text-4xl">
              {myProduct?.priceAfterDiscount} EGP
            </span>
            <span className="text-lg sm:text-2xl text-slate-500 line-through">
              {myProduct?.price} EGP
            </span>
          </div>
        ) : (
          <span className="text-[#16A34A] font-bold text-2xl sm:text-4xl">
            {myProduct?.price} EGP
          </span>
        )}

        {myProduct?.priceAfterDiscount && (
          <span className="bg-red-500 text-white text-base sm:text-lg px-3 py-0.5 rounded-3xl">
            Save {Math.round(((myProduct.price - myProduct.priceAfterDiscount) / myProduct.price) * 100)}%
          </span>
        )}
      </div>

<div className='total-price flex justify-between items-center mt-5 bg-gray-100 rounded-lg p-3 sm-w-full w-full'>
  <p className='text-gray-600 text-lg '>Total Price:</p>
    
        {myProduct?.priceAfterDiscount ? (
          <div className="flex flex-wrap gap-x-4 items-center">
            <span className="text-[#16A34A] font-bold text-2xl sm:text-4xl">
              {myProduct?.priceAfterDiscount} EGP
            </span>
           
          </div>
        ) : (
          <span className="text-[#16A34A] font-bold text-2xl sm:text-4xl">
            {myProduct?.price} EGP
          </span>
        )}

     

</div>


<div className='flex-col flex w-full items-center md:flex-row gap-3 '>
  <button className=' flex cursor-pointer   gap-2 items-center justify-center bg-[#16A34A] hover:bg-green-700 md:w-1/2 w-full mt-6 md:mt-6 md:mb-4 rounded-lg p-3 text-white text-xl font-bold'>
    <FaCartShopping/>
    Add to Cart
  </button>
  <button className=' flex cursor-pointer  gap-2 items-center justify-center bg-gray-900 hover:bg-gray-800  md:w-1/2 w-full mb-2 rounded-lg p-3 md:mt-6 md:mb-4 text-white text-xl font-bold'>
    < FaBolt/>
    Buy Now
    
  </button>
</div>

<div className='wish-list flex mt-3 gap-3'>
  <div className='flex items-center w-[88%] p-3 border text-gray-800 gap-2 text-xl rounded-lg justify-center hover:text-[#16A34A] hover:border-[#16A34A] border-gray-300 md:w-[93%] cursor-pointer '>
  <FiHeart/>
  Add to Wishlist
</div>
<div className='flex items-center w-[12%] p-3 border text-gray-800 gap-2 text-xl rounded-lg justify-center hover:text-[#16A34A] hover:border-[#16A34A] border-gray-300 md:w-[7%] cursor-pointer '>
  <FaShareAlt/>
</div>
</div>

<div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-200 pt-5 sm:grid-cols-3">
  {[
    [FaTruck, "Free Delivery", "Orders over 500"],
    [FaRotateLeft, "30 Days Return", "Money back"],
    [FaShieldHalved, "Secure Payment", "100% Protected"],
  ].map(([Icon, title, text]) => {
    const Ico = Icon as React.ElementType
    return (
      <div key={title as string} className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-green-100 text-[#16A34A]">
          <Ico />
        </span>
        <div>
          <p className="text-sm font-semibold">{title as string}</p>
          <p className="text-xs text-gray-500">{text as string}</p>
        </div>
      </div>
    )
  })}
</div>

    </div>


 

  </div>
 

<ProductTabs product={myProduct} />
<RelatedProducts categoryId={myProduct?.category?._id} currentId={id} />
</>
        
       
  )
}