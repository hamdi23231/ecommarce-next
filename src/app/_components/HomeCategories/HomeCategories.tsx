import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';
import { getAllCategories } from '@/api/services/routemisr';

const banners = [
  {
    badge: '🔥 Deal of the Day',
    title: 'Fresh Organic Fruits',
    text: 'Get up to 40% off on selected organic fruits',
    off: '40% OFF',
    code: 'ORGANIC40',
    button: 'Shop Now',
    bg: 'from-emerald-500 to-emerald-700',
    color: 'text-emerald-600',
  },
  {
    badge: '✨ New Arrivals',
    title: 'Exotic Vegetables',
    text: 'Discover our latest collection of premium vegetables',
    off: '25% OFF',
    code: 'FRESH25',
    button: 'Explore Now',
    bg: 'from-orange-500 to-rose-500',
    color: 'text-orange-500',
  },
];

export default async function HomeCategories() {
  const allCategories = await getAllCategories();

  return (
    <div className="w-[90%] mx-auto my-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="border-s-4 border-[#16A34A] ps-3 text-2xl md:text-3xl font-bold">
          Shop By <span className="text-[#16A34A]">Category</span>
        </h2>
        <Link href="/categories/allcategories" className="flex items-center gap-2 text-sm font-medium text-[#16A34A] hover:underline">
          View All Categories <FaArrowRight />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {allCategories?.map((category) => (
          <Link
            key={category._id}
            href={`/CategoryDetails/${category._id}`}
            className="flex flex-col items-center gap-3 rounded-lg bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <img src={category.image} alt={category.name} className="size-20 rounded-full object-cover" />
            <h3 className="text-sm font-medium">{category.name}</h3>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {banners.map((b) => (
          <div key={b.code} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${b.bg} p-6 text-white`}>
            <span className="absolute -right-10 -top-10 size-32 rounded-full bg-white/10" />
            <span className="absolute -bottom-10 -left-10 size-28 rounded-full bg-white/10" />
            <div className="relative">
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs">{b.badge}</span>
              <h3 className="mt-3 text-2xl font-bold">{b.title}</h3>
              <p className="mt-1 text-sm text-white/90">{b.text}</p>
              <p className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold">{b.off}</span>
                <span className="text-xs text-white/80">Use code: <b className="text-white">{b.code}</b></span>
              </p>
              <Link href="/shop" className={`mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold ${b.color}`}>
                {b.button} <FaArrowRight />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}