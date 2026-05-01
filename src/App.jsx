import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout' 
import About from './pages/About' 
import Contact from './pages/Contact' 
import Blog from './pages/Blog' 
import Cont from './pages/Cont' 


export default function App() {
    let route = createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            children: [
                {
                    index: true, 
                    element: <Blog />
                },
                {
                    path: "about",
                    element: <About />
                },
                {
                    path: "blog",
                    element: <Blog />
                },
                {
                    path: "contact",
                    element: <Contact />
                },
                {
                    path: "cont",
                    element: <Cont />
                },
            ]
        }
    ])
  return <RouterProvider router={route}/>
}