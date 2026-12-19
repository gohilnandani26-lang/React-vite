import React from 'react'

function Footer() {
    return (
        <>
            <footer class="text-gray-600 body-font">
                <div class="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
                    <div class="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left md:mt-0 mt-10">
                        <a class="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
                            <img alt="logo" class="object-cover object-center w-full h-full block" src="logo.png" />
                        </a>
                        <p class="mt-2 text-sm text-gray-500">Your one-stop destination for quality products, great deals and a smooth shopping experience.</p>
                    </div>
                    <div class="flex-grow flex flex-wrap md:pr-20 -mb-10 md:text-left text-center order-first">
                        <div class="lg:w-1/4 md:w-1/2 w-full px-4">
                            <h2 class="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">Quick Links</h2>
                            <nav class="list-none mb-10">
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Home</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">About me</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Shop</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Contact me</a>
                                </li>
                            </nav>
                        </div>
                        <div class="lg:w-1/4 md:w-1/2 w-full px-4">
                            <h2 class="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">CATEGORIES</h2>
                            <nav class="list-none mb-10">
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Electronic</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Fashion</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Beauty</a>
                                </li>
                            </nav>
                        </div>
                        <div class="lg:w-1/4 md:w-1/2 w-full px-4">
                            <h2 class="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">Policies</h2>
                            <nav class="list-none mb-10">
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Privacy Policy</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Terms & Conditions</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Return Policy</a>
                                </li>
                                <li>
                                    <a class="text-gray-600 hover:text-gray-800">Shipping Policy</a>
                                </li>
                            </nav>
                        </div>

                    </div>
                </div>
                <div class="bg-gray-100">
                    <div class="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row bg-sky-400">
                        <p class="text-black text-sm text-center sm:text-left">© 2026 Online Shopping.
                            <a href="https://shoping.com/online shoping" rel="noopener noreferrer" class="text-black ml-1" target="_blank">All Rights Reserved.</a>
                        </p>
                    </div>
                </div>

            </footer>
        </>
    )
}

export default Footer
