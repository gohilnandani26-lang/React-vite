import React from 'react'
import { Link } from 'react-router'
function Navbar() {
    return (
        <>
            <header className="bg-cyan-200 body-font">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                    <img src="logo.png" alt="logo" className='w-24' />
                    <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                        <span className="ml-3 text-xl">Online Shopping</span>
                    </a>

                    <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
                        <Link to="/" className="mr-5 hover:text-gray-900">Home</Link>
                        <Link to="/Shop" className="mr-5 hover:text-gray-900">Shop</Link>
                        <Link to="/About" className="mr-5 hover:text-gray-900">About Us</Link>
                        <Link to="/Contant" className="mr-5 hover:text-gray-900">Contant</Link>
                    </nav>
                   <Link to='/Login'> <button className="bg-gray-100 hover:bg-gray-200 rounded py-2 px-4 mt-4 md:mt-0 ml-2">Login</button></Link>
                </div>
            </header>
        </>
    )
}

export default Navbar
