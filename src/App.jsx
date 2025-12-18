import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import About from './Components/About'
import Contact from './Components/Contact'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Portfolio from './Components/Portfolio'
import Home from './Components/Home'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'



function App() {
  const routes= createBrowserRouter([
    {path: '/', element: <Layout/>, children:[
      {index: true, element: <Home/>},
      {path: 'about', element: <About/>},
      {path: 'portfolio', element: <Portfolio/>},
      {path: 'contact', element: <Contact/>},
      {path: 'navbar', element: <Navbar/>},
      {path: 'footer', element: <Footer/>}
    ]}
  ])

  return (
    <>
    <RouterProvider router={routes}></RouterProvider>

    </>
  )
}

export default App
