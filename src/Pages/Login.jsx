import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

function Login() {
  return (
   <>
    <Navbar/>

            <section className="text-gray-600 body-font">
                <div className="container px-5 py-24 mx-auto">

                    <div className="lg:w-1/3 md:w-1/2 mx-auto bg-gray-50 p-8 rounded-lg shadow-md">

                        <h1 className="text-gray-900 text-3xl font-medium text-center mb-6">
                            Login
                        </h1>

                        <p className="text-center mb-8">
                            Welcome Back! Login to your account.
                        </p>

                        <div className="mb-4">
                            <label htmlFor="email" className="leading-7 text-sm text-gray-600">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3"
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="leading-7 text-sm text-gray-600">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3"
                            />
                        </div>

                        {/* <div className="flex justify-between items-center mb-6 text-sm">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" />
                                Remember Me
                            </label>

                            <Link to="/forgot-password" className="text-indigo-500 hover:text-indigo-700" >
                                Forgot Password?
                            </Link>
                        </div> */}

                        <button className="w-full text-white bg-indigo-500 hover:bg-indigo-700 py-2 px-8 rounded text-lg">
                            Login
                        </button>

                        {/* <p className="text-center mt-6">
                            Don't have an account?
                            <Link to="/register" className="text-indigo-500 ml-1">
                                Register
                            </Link>
                        </p> */}

                    </div>
                </div>
            </section>

            <Footer/>
        </>
  )
}

export default Login
