import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


export default function Footer() {
  return (
    <>
      <div className='bg-sky-950 w-full'>
        <div className="container p-20 text-white ">
          <div className="row flex justify-center  mx-auto">
            <div className="col w-1/3 ms-4">
            <h2 className='font-bold text-2xl  py-4'>LOCATION</h2>
            <span className='py-4'>2215 John Daniel Drive</span>
             </div>
             <div className="col w-1/3">
            <h2 className='font-bold text-2xl py-4'>AROUND THE WEB</h2>
            <ul className='flex gap-2 pt-4'>
              <div className="iconframe w-10 h-10 rounded-full border flex justify-center items-center">
              <li> <FontAwesomeIcon icon= "fa-brands fa-facebook" /></li>
              </div>
              <div className="iconframe w-10 h-10 rounded-full border flex justify-center items-center">
              <li> <FontAwesomeIcon icon= "fa-brands fa-twitter" /></li>
              </div>
              <div className="iconframe w-10 h-10 rounded-full border flex justify-center items-center">
              <li> <FontAwesomeIcon icon= "fa-brands fa-linkedin" /></li>
              </div>
              <div className="iconframe w-10 h-10 rounded-full border flex justify-center items-center">
              <li> <FontAwesomeIcon icon= "fa-solid fa-globe" /></li>
              </div>
            </ul>
             </div>
             <div className="col w-1/3 text-center">
            <h2 className='font-bold text-2xl py-4'>ABOUT FREELANCER</h2>
            <span className='pb-4'>2215 John Daniel Drive</span>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
             </div>
          </div>
        </div>
<div className="copyright w-full py-10 bg-gray-950 flex justify-center text-white">
  <span>Copyright © Your Website 2021</span>

</div>
      </div>
    </>
  )
}
