import React from 'react'
import home from '../assets/images Ex2.png'
import cake from '../assets/images Ex3.png'
import circus from '../assets/images Ex4.png'

export default function Portfolio() {
  return (
    <>
    <h1 className='text-center text-4xl font-bold py-6 text-sky-950'>PORTFOLIO COMPONENT</h1>
    <div className="icon flex content-center items-center justify-center mb-4 before:content-[''] before:w-25 before:bg-sky-950 before:h-1.5 after:content-[''] after:w-25 after:bg-sky-950 after:h-1.5  ">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8 text-sky-950 px-1 ">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
  </svg>
</div>
    <div className="container">
      <div className="flex flex-row flex-wrap">
        
      <div className="col w-1/3 p-2">
        <div className="image relative group/item ">
          <img src={home} alt=""  className='rounded-md'/>
          <div className="layer invisible group-hover/item:visible content-[''] h-full bg-teal-700 top-0 inset-0 opacity-75 absolute rounded-md flex justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white font-bold">
  <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>

          </div>
        </div>
        </div>
        <div className="col w-1/3 p-2">
        <div className="image relative group/item ">
          <img src={cake} alt=""  className='rounded-md'/>
          <div className="layer invisible group-hover/item:visible content-[''] h-full bg-teal-700 top-0 inset-0 opacity-75 absolute rounded-md flex justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white font-bold">
  <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>

          </div>
        </div>
        </div>
        <div className="col w-1/3 p-2">
        <div className="image relative group/item ">
          <img src={circus} alt=""  className='rounded-md'/>
          <div className="layer invisible group-hover/item:visible content-[''] h-full bg-teal-700 top-0 inset-0 opacity-75 absolute rounded-md flex justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white font-bold">
  <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>

          </div>
        </div>
        </div>
        <div className="col w-1/3 p-4">
        <div className="image relative group/item ">
          <img src={home} alt=""  className='rounded-md'/>
          <div className="layer invisible group-hover/item:visible content-[''] h-full bg-teal-700 top-0 inset-0 opacity-75 absolute rounded-md flex justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white font-bold">
  <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>

          </div>
        </div>
        </div>
          <div className="col w-1/3 p-4">
        <div className="image relative group/item ">
          <img src={circus} alt=""  className='rounded-md'/>
          <div className="layer invisible group-hover/item:visible content-[''] h-full bg-teal-700 top-0 inset-0 opacity-75 absolute rounded-md flex justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white font-bold">
  <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>

          </div>
        </div>
        </div>
        <div className="col w-1/3 p-4">
        <div className="image relative group/item ">
          <img src={cake} alt=""  className='rounded-md'/>
          <div className="layer invisible group-hover/item:visible content-[''] h-full bg-teal-700 top-0 inset-0 opacity-75 absolute rounded-md flex justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-16 text-white font-bold">
  <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>

          </div>
        </div>
        </div>
        

        
      </div>
    </div>
      
    </>
  )
}
