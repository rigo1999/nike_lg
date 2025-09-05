import React from 'react';
import Hero from './sections/Hero';
import Popular from './sections/Popular';
import Nav from "./components/nav";
import SuperQuality  from './sections/SuperQuality';
import Services from './sections/Services';
import SpecialOffers from './sections/SpecialOffers';
import CustomerReviews from "./sections/Reviews"
import Subscribe from './sections/Subscribe';
import Footer from './Footer';

const App = ()=>(
  <main className='relative ' >
    <Nav/>
   <section className='xl:padding-l wide: padding-r padding-b m-0'><Hero/></section>
   
   <section className='padding'><Popular/></section>

   <section className='padding'><SuperQuality/></section>
   <section className='padding-x py-10'><Services/></section>
   <section className='padding'><SpecialOffers/></section>
   <section className='bg-pale-blue padding'><CustomerReviews/></section>
   
   <section className='padding-x sm:py-32 py-16 w-full'><Subscribe/></section>
   
   <section id ='contact-us'className='padding-x bg-black padding-t pd-8'><Footer /></section>
   
  
  </main>
)

export default App; 