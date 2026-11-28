import getAllProducts from "@/api/services/routemisr";
import Link from "next/link";
import ProductCard from "../ProductCard/ProductCard";
import ProductsSlider from "../ProductsSlider/ProductsSlider";

export default async function RelatedProducts({
  categoryId,
  currentId,
}: {
  categoryId?: string;
  currentId?: string;
}) {
  const allProducts = await getAllProducts();
const related = allProducts?.filter((p) => p.id !== currentId) ?? [];

  if (!related.length) return null;

  return (
    <ProductsSlider
      title={
        <>
          You May Also <span className="text-[#16A34A]">Like</span>
        </>
      }
    >
      {related.map((product) => (
        <div
          key={product.id}
          className="w-1/2 shrink-0 snap-start p-3 md:w-1/3 lg:w-1/4 xl:w-1/5"
        >
          <Link href={`/productDetails/${product.id}`} className="block h-full">
            <ProductCard product={product} />
          </Link>
        </div>
      ))}
    </ProductsSlider>
  );
}