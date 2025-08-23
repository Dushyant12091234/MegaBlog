/*import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo.jsx'

function Footer() {
  return (
    <section className="relative overflow-hidden py-10 bg-gray-400 border border-t-2 border-t-black">
            <div className="relative z-10 mx-auto max-w-7xl px-4">
                <div className="-m-6 flex flex-wrap">
                    <div className="w-full p-6 md:w-1/2 lg:w-5/12">
                        <div className="flex h-full flex-col justify-between">
                            <div className="mb-4 inline-flex items-center">
                                <Logo width="100px" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">
                                    &copy; Copyright 2023. All Rights Reserved by DevUI.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="tracking-px mb-9  text-xs font-semibold uppercase text-gray-500">
                                Company
                            </h3>
                            <ul>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Features
                                    </Link>
                                </li>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Pricing
                                    </Link>
                                </li>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Affiliate Program
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Press Kit
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="tracking-px mb-9  text-xs font-semibold uppercase text-gray-500">
                                Support
                            </h3>
                            <ul>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Account
                                    </Link>
                                </li>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Help
                                    </Link>
                                </li>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Contact Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Customer Support
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-3/12">
                        <div className="h-full">
                            <h3 className="tracking-px mb-9  text-xs font-semibold uppercase text-gray-500">
                                Legals
                            </h3>
                            <ul>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                                <li className="mb-4">
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className=" text-base font-medium text-gray-900 hover:text-gray-700"
                                        to="/"
                                    >
                                        Licensing
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
  )
}

export default Footer */

import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'
import Container from '../Container/Container'

function Footer() {
  return (
    <footer className="bg-white py-10 border-t-2 border-gray-200">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

         
          <div className="mb-4 md:mb-0">
            <div className="mb-4">
              <Link to='/'>
                <Logo width="100px" />
              </Link>
            </div>
            <p className="text-sm text-gray-600">
              &copy; Copyright 2023. All Rights Reserved by DevUI.
            </p>
          </div>

          
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Features</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Pricing</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Affiliate Program</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Press Kit</Link></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Account</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Help</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Contact Us</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Customer Support</Link></li>
            </ul>
          </div>

        
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
              Legals
            </h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Terms & Conditions</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/" className="text-base text-gray-600 hover:text-blue-600">Licensing</Link></li>
            </ul>
          </div>

        </div>
      </Container>
    </footer>
  )
}

export default Footer 

