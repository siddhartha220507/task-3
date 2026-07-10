import React from 'react'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-8 py-4 text-black">
      <div className="mainlogo">
        <img className='object-cover h-auto w-28' src="logo.png" alt="" />
      </div>
      <div className="flex justify-center gap-3">
        <a className='border-2 border-transparent px-4 py-1.5 rounded-3xl transition-all duration-300 ease-in-out hover:border-black' href="">USD Bloom</a>
        <a className='border-2 border-transparent px-4 py-1.5 rounded-3xl transition-all duration-300 ease-in-out hover:border-black' href="">Business</a>
        <a className='border-2 border-transparent px-4 py-1.5 rounded-3xl transition-all duration-300 ease-in-out hover:border-black' href="">Treasury</a>
        <a className='border-2 border-transparent px-4 py-1.5 rounded-3xl transition-all duration-300 ease-in-out hover:border-black' href="">Developers</a>
        <a className='border-2 border-transparent px-4 py-1.5 rounded-3xl transition-all duration-300 ease-in-out hover:border-black' href="">Join Us</a>
      </div>
      <button className='px-7 py-1.5 cursor-pointer bg-gray-950 text-amber-50 rounded-3xl transition-transform duration-300 ease-in-out hover:scale-105'>Launch Beta</button>
    </div>
  )
}

export default Navbar