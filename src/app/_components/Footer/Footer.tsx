 
 

 
import Link from 'next/link';
import React from 'react'
 
 
import { FaEnvelope, FaFacebook, FaInstagram, FaLocationDot, FaPhone, FaTwitter, FaYoutube } from 'react-icons/fa6'
 
 
import { GiShoppingCart } from 'react-icons/gi'
 const coulmns = [
  {
  title:'Shop',
  links: [

  { label: 'All Products', href: '/products' },
  { label: 'Categories', href: '/categories' },
  { label: 'Brands', href: '/brands' },
  { label: 'Electronics', href: '/categories/electronics' },
  { label: "Men's Fashion", href: '/categories/mens-fashion' },
  { label: "Women's Fashion", href: '/categories/womens-fashion' },

]},
 {
    title: 'Account',
    links: [
      { label: 'My Account', href: '/account' },
      { label: 'Order History', href: '/allorders' },
      { label: 'Wishlist', href: '/wishlist' },
      { label: 'Shopping Cart', href: '/cart' },
      { label: 'Sign In', href: '/login' },
      { label: 'Create Account', href: '/register' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Help Center', href: '/help' },
      { label: 'Shipping Info', href: '/shipping' },
      { label: 'Returns & Refunds', href: '/returns' },
      { label: 'Track Order', href: '/track-order' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
];


export default function Footer() {
  return (
    <>
<div className='grid grid-cols-1 lg:grid-cols-3 gap-10 font-semibold bg-[#101828] p-6 sm:p-10'>
 
  <div>
    <div className='flex items-center justify-center gap-2 text-3xl bg-white rounded-lg w-[220px] mb-4 p-2'>
      <GiShoppingCart className='text-[#16A34A]' />
      <h1 className='text-gray-800'>Fresh Cart</h1>
    </div>

    <p className='text-gray-400 mb-4'>
      FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
    </p>

    <a href="tel:+18001234567" className="flex items-center gap-2 mb-2 text-gray-400 hover:text-[#16A34A] transition-colors duration-200">
      <FaPhone className='text-[#16A34A]' />
      <p>+1 (800) 123-4567</p>
    </a>

    <a href="mailto:support@freshcart.com" className="flex items-center gap-2 mb-2 text-gray-400 hover:text-[#16A34A] transition-colors duration-200">
      <FaEnvelope className='text-[#16A34A]' />
      <p>support@freshcart.com</p>
    </a>

    <div className="flex items-center gap-2 mb-2">
      <FaLocationDot className='text-[#16A34A]' />
      <p className='text-gray-400'>123 Commerce Street, New York, NY 10001</p>
    </div>

    <div className='flex gap-3 pt-2'>
      <a href="https://www.facebook.com" target='_blank' rel="noopener noreferrer" aria-label="Facebook"
        className="size-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 transition-colors duration-200 hover:bg-[#16A34A] hover:text-white">
        <FaFacebook size={16} />
      </a>
      <a href="https://www.twitter.com" target='_blank' rel="noopener noreferrer" aria-label="Twitter"
        className="size-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 transition-colors duration-200 hover:bg-[#16A34A] hover:text-white">
        <FaTwitter size={16} />
      </a>
      <a href="https://www.instagram.com" target='_blank' rel="noopener noreferrer" aria-label="Instagram"
        className="size-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 transition-colors duration-200 hover:bg-[#16A34A] hover:text-white">
        <FaInstagram size={16} />
      </a>
      <a href="https://www.youtube.com" target='_blank' rel="noopener noreferrer" aria-label="Youtube"
        className="size-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 transition-colors duration-200 hover:bg-[#16A34A] hover:text-white">
        <FaYoutube size={16} />
      </a>
    </div>
  </div>

  {/* القسم الثاني: أعمدة الروابط */}
  <div className='lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-8'>
    {coulmns.map((col) => (
      <div key={col.title}>
        <h3 className='text-white text-xl font-bold mb-5'>{col.title}</h3>
        <ul className='space-y-4'>
          {col.links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className='text-gray-400 hover:text-[#16A34A] transition-colors duration-200'
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>

</div>

  </>
  )
}
