import getAllProducts from '@/api/services/routemisr';
import React from 'react'

import ProductCard from '../ProductCard/ProductCard';


import  Link  from 'next/link';
import Newsletter from '@/components/ui/Newsletter';

  
export default async function FeaturdProducts() {

 
const allProducts =await getAllProducts()
console.log("data",allProducts);

  return (
    <>
   <h1 className='text-2xl md:text-4xl w-[90%] mx-auto font-bold border-[#16A34A] border-s-8 ps-3 '>
    Featured <span className='text-[#16A34A]'>Products</span>
  </h1>

  <div className='flex mx-auto w-[90%] my-8 flex-wrap'>
    {allProducts?.map((product) => (
      <Link
        href={`/productDetails/${product.id}`}
        key={product.id}
        className='block p-3 sm:p-3 w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5'
      >
        <ProductCard product={product} />
      </Link>
    ))}
<Newsletter />
 
 </div>
    </>
  )
}
