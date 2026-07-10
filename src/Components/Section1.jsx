import React from 'react'

const Section1 = () => {
  return (
    <div className="px-9">
        <div className=' rounded-3xl flex items-center justify-center flex-col gap-4 text-center h-[calc(100vh-80px)] bg-[url("section1image.png")] bg-cover bg-top '>
            <h1 className='text-5xl text-black'>Where Money Grows</h1>
            <p className='text-black'>A programmable, Utility-driven stable token <br /> designed for native value accruel and seamless <br /> integration into DeFI. </p>
            <button className='px-7 py-1.5 cursor-pointer bg-gray-950 text-amber-50 rounded-3xl transition-transform duration-300 ease-in-out hover:scale-105'>Try now</button>  
        </div>
    </div>
  )
}

export default Section1