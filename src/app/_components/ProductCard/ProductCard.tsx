import React from 'react'
import { ProductType } from '@/api/types/product.type';
import { FaRegStar, FaStar } from 'react-icons/fa6';
import AddBtn, { CardActions } from '../AddBtn/AddBtn';

export default function ProductCard({ product }: { product: ProductType }) {
  return (
    <div className='group relative px-2 border rounded-lg shadow-md transition-all duration-200 ease-out hover:-translate-y-2.5 hover:shadow-2xl sm:px-5 h-auto sm:h-full pb-4 py-1'>
      {product.priceAfterDiscount && (
        <span className="absolute top-2 left-3 sm:top-3 sm:left-4 bg-red-500 text-white text-sm font-semibold px-2 py-1 rounded">
          -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
        </span>
      )}

      <CardActions productId={product._id} />

      <div className="flex items-center justify-center">
        <img
          src={product.imageCover}
          alt={product.title}
          className="w-full object-contain"
        />
      </div>

      <div className="mt-3 sm:mt-4">
        <p className="text-gray-500 text-xs sm:text-sm">{product.category?.name}</p>
        <h2 className="text-base sm:text-lg font-medium line-clamp-2">{product.title}</h2>

        <div className="flex flex-wrap items-center gap-x-2 mt-1">
          <div className="flex text-base sm:text-xl">
            {Array.from({ length: 5 }).map((_, i) =>
              i < Math.round(product.ratingsAverage) ? (
                <FaStar key={i} className="text-yellow-400" />
              ) : (
                <FaRegStar key={i} className="text-yellow-400" />
              )
            )}
          </div>
          <p className="text-gray-600 text-xs sm:text-sm">
            {product.ratingsAverage?.toFixed(1)} ({product.ratingsQuantity})
          </p>
        </div>

        <div className="flex justify-between items-center gap-2 mt-3">
          {product.priceAfterDiscount ? (
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-[#16A34A] font-bold text-lg sm:text-xl">
                {product.priceAfterDiscount} EGP
              </span>
              <span className="text-slate-500 line-through text-xs sm:text-sm">
                {product.price} EGP
              </span>
            </div>
          ) : (
            <span className="text-[#16A34A] font-bold text-lg sm:text-xl">
              {product.price} EGP
            </span>
          )}

          <AddBtn productId={product._id} />
        </div>
      </div>
    </div>
  )
}