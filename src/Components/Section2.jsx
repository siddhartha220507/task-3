import React from 'react'

const Section2 = () => {
  return (
    <div className='flex justify-between items-center flex-col px-20 py-6'>
      <div className="flex justify-between w-full py-8">
        <div className="flex justify-center items-start gap-6 flex-col">
            <h1 className='text-5xl'>What is USD Bloom?</h1>
            <button className='px-6.5 py-1.5 cursor-pointer bg-gray-950 text-amber-50 rounded-3xl transition-transform duration-300 ease-in-out hover:scale-105'>Explore Now</button>
        </div>
        <div className="flex justify-center items-start flex-col">
            <h2 className='text-2xl'>USD Bloom is a yield-bearing <br />stablecoin that helps your capital <br />grow while staying pegged to the <br />U.S. dollar.</h2>
        </div>
      </div>
      <div className="flex items-center justify-between w-full gap-10">
        <div className='h-80 w-150 bg-[url("section2image.png")] bg-cover bg-bottom-right rounded-3xl flex justify-between items-start flex-col px-10 pb-25 pt-10'>
                <h2 className='text-3xl' >Capital that grows</h2>
                <p>Earn passive income as your stable coins <br /> are deployed into high performing <br /> DeFI Protocols </p>
            </div>
            <div className="bg-[#2C2745] h-80 w-100 rounded-3xl flex justify-between items-start flex-col p-10">
                <h2 className='text-3xl text-amber-50'>Always liquid always stable</h2>
                <p className='text-amber-50'>Stay fully dollar-pegged with instant access to your funds - no lockups or delays.</p>
            </div>
            <div className="bg-[#2C2745] h-80 w-100 rounded-3xl flex justify-between items-start flex-col p-10">
                <h2 className='text-3xl text-amber-50'>100% hands free</h2>
                <p className='text-amber-50'>No need to manage strategies manually. USD Bloom works in the background for you.</p>
            </div>
      </div>
      <div className="w-full flex justify-between items-center py-10 px-1">
        <p className='text-l'>Backed by the best comanies and <br /> visionary angels</p> 
        <div className="right">
            <img className='h-auto w-200' src="brandnamesimage.png" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Section2
