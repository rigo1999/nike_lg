import React from 'react';
import PopularProductCard from '../components/PopularProductCard';
import { shoe4,shoe5,shoe6,shoe7 } from '../assets/images';
const Popular = () => {
  const products = [
    {
        imgURL: shoe4,
        name: "Nike Air Jordan-01",
        price: "$200.20",
    },
    {
        imgURL: shoe5,
        name: "Nike Air Jordan-10",
        price: "$210.20",
    },
    {
        imgURL: shoe6,
        name: "Nike Air Jordan-100",
        price: "$220.20",
    },
    {
        imgURL: shoe7,
        name: "Nike Air Jordan-001",
        price: "$230.20",
    },
    {
        imgURL: shoe7,
        name: "Nike Air Jordan-001",
        price: "$230.20",
    },
    {
        imgURL: shoe7,
        name: "Nike Air Jordan-001",
        price: "$230.20",
    },
    {
        imgURL: shoe7,
        name: "Nike Air Jordan-001",
        price: "$230.20",
    },
    {
        imgURL: shoe7,
        name: "Nike Air Jordan-001",
        price: "$230.20",
    },
];
  return (
   <section id='products' className='max-container max-sm:mt-12'>
    <div className='flex flex-col justify-start gap-5'>
      <h2 className='text-4xl font-palanquin font-bold'>
        Our <span className='text-custom-purple'> Popular</span> Products</h2>
    <p className='lg:max-w-lg mt-2 font-montserrat text-slate-gray'>Indulge in exceptional quality and style with our most coveted selections.
      Explore a world of comfort.</p>

    </div>
    <div className=' mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-4 gap-14  '>
    {products.map((product)=>(
      <PopularProductCard key={product.name} name={product.name} imgURL={product.imgURL} price={product.price}/>
    ))}
    </div>
   </section>
  )
}
export default Popular;
