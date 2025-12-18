import React from 'react'

export default function Contact() {
  return (
    <>
      <h1 className='text-center text-4xl font-bold py-6 text-sky-950'>CONTACT SECTION</h1>
    <div className="icon flex content-center items-center justify-center  before:content-[''] before:w-25 before:bg-sky-950 before:h-1.5 after:content-[''] after:w-25 after:bg-sky-950 after:h-1.5  ">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8 text-sky-950 px-1 ">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
  </svg>
</div>
<div className="container mt-8">
  <form action="" className='flex flex-col w-1/2  mx-auto gap-12 '>
    <input type="text" placeholder='userName' className=' border-b border-gray-300  p-2 w-full ' />
    <input type="number" placeholder='userAge' className=' border-b border-gray-300  p-2 w-full '  />
    <input type="mail" placeholder='userEmail' className=' border-b border-gray-300  p-2 w-full '  />
    <input type="password" placeholder='userPassword' className=' border-b border-gray-300  p-2 w-full '  />
    <button className='p-2 bg-teal-500 w-40 text-white rounded-md mb-4'>send Mesage</button>
  </form>
</div>

    </>
  )
}
