import React from 'react';
import {hamburger} from '../assets/icons';
import {headerLogo} from "../assets/images";

const Nav = () => {
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about-us", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#contact-us", label: "Contact Us" },]
  return (
    <header className='padding-x py-8 absolute z-10 w-full'>
      <nav className='flex justify-between items-center max-container'>
        <a href="/"><img 
        src={headerLogo} 
        alt="logo" 
        style={{color: "red"}}
        width={130}
        height={29}/>
        </a>
        <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden'>
        {navLinks.map((item)=>(
          <li key={item.label}>
            <a href={item.href} className='font-montserrat leading-normal text-lg text-slate-gray
            '>
              {item.label}
              </a>
          </li>
        ))}
        </ul>

        {/*hamburger menu*/ }
        <div className='hidden max-lg:block'>
        <img src={hamburger} alt="hamburger" width={25} height={25} />
        </div>
      </nav>
    </header>
  )
}

export default Nav;
