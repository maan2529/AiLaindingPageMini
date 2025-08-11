import React from 'react'
import { createBrowserRouter, RouterProvider, } from "react-router";
import Layout from "./Layout.jsx"
import Hero from "./components/Hero.jsx";
import Features from './components/Features.jsx';
import Pricing from './components/Pricing.jsx';
import Reviews from './components/Reviews.jsx';
const AppRouter = () => {
    let router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                { index: true, element: <Hero /> },
                
            ],
        },
    ]);

    return (
        <RouterProvider router={router} />
    )
}

export default AppRouter