import {getSpecificCategory } from '@/api/services/routemisr'
import React from 'react'


export default async function CategoryDetails(props: { params: Promise<{ id: string }> }) { 
const params =await props.params
const id = params.id


 const category = await getSpecificCategory(id);
 

   return (
    <div className="w-[90%] mx-auto my-8">
      <div className="flex items-center gap-4">
        <img
          src={category?.image}
          alt={category?.name}
          className="size-24 rounded-full object-cover"
        />
        <h1 className="text-2xl md:text-4xl font-bold border-[#16A34A] border-s-8 ps-3">
          {category?.name}
        </h1>
      </div>
    </div>
  );
}