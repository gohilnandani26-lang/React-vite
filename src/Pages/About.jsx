import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'

function About() {
  return (
    <>
      <Navbar />
      {/* <h1 className='text-9xl font-semibold text-green-950'>About us</h1> */}
      <section class="text-gray-600 body-font">
        <div class="container px-5 py-24 mx-auto flex flex-wrap">
          <div class="flex flex-col text-center w-full mb-12">
            <h1 class="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">About Us</h1>
            <p class="lg:w-2/3 mx-auto leading-relaxed text-base">A World Learning & popular online shopping solution provider.</p>
          </div>
          <div class="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
            <div class="w-full sm:p-4 px-4 mb-6">
              <h1 class="title-font font-medium text-xl mb-2 text-gray-900">Welcome to Online Shopping, your one-stop destination for convenient and enjoyable online shopping.</h1>
              <div class="leading-relaxed">We believe shopping should be simple, affordable, and accessible to everyone. Our platform brings together a wide range of products, including fashion, electronics, beauty products, footwear, accessories, and home essentials.
                Our goal is to provide customers with quality products, competitive prices, secure payments, and a smooth shopping experience.
                Discover more, shop smarter, and enjoy shopping with us!.</div>
            </div>
            <div class="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 class="title-font font-medium text-3xl text-gray-900">4.7K</h2>
              <p class="leading-relaxed">Users</p>
            </div>
            <div class="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 class="title-font font-medium text-3xl text-gray-900"> 90 K</h2>
              <p class="leading-relaxed">Heppy Customer</p>
            </div>
            <div class="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 class="title-font font-medium text-3xl text-gray-900">50+</h2>
              <p class="leading-relaxed">product offer</p>
            </div>
            <div class="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
              <h2 class="title-font font-medium text-3xl text-gray-900">100K +</h2>
              <p class="leading-relaxed">Products</p>
            </div>
          </div>
          <div class="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0">
            <img class="object-cover object-center w-700 h-170" src="about.png" alt="stats" />
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default About
