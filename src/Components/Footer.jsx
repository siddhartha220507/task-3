import React from 'react'

const Footer = () => {
  return (
    <div className='flex justify-between items-start px-20 gap-42'>
      <div className='flex justify-items-start items-start flex-col gap-2'>
        <p>USD bloom in action</p>
        <h1 className='text-4xl pb-5'>Use cases</h1>
        <p>USD bloom offers a variety of use cases for developers, businesses and treasuries seeking secure and profitable stablecoin integrations</p>
      </div>
      <div className='bg-[url("fterimage.png")] bg-cover bg-top w-160 h-150 flex justify-start items-start gap-3 flex-col py-10 rounded-3xl px-8 mt-32'>
        <h1 className='text-4xl pb-5'>Business</h1>
        <p>Boost user engagement by offering USD bloom, a secure that-backed stablecoin with high yields, allowing your customers to earn effortlessly on your platform,</p>
        <a href="">learn more</a>
      </div>
    </div>
  )
}

export default Footer
