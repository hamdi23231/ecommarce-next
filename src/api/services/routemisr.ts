import { CategoryType, ProductType } from "../types/product.type";

export default async function getAllProducts() :Promise <ProductType[] | undefined> {
try{
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products`)
    const data =await res.json();
   return data.data
    
}
catch(err){
    return undefined
    console.log(err);
    
}
    }




   export async function getSingleProduct(id:string): Promise<ProductType | undefined>  {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    const data = await res.json()
    return data.data
  } catch (err) {
    console.log(err)
    return undefined
  }
}




export async function getAllCategories(): Promise<CategoryType[] | undefined> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.log(err);
    return undefined;
  }
}




 export async function getSpecificCategory(id:string): Promise<CategoryType | undefined>  {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
    const data = await res.json()
    return data.data
  } catch (err) {
    console.log(err)
    return undefined
  }
}







