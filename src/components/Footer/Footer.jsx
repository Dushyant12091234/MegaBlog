import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";
import Container from "../Container/Container";

function Footer() {
  return (
    <footer className="bg-white py-10 border-t-2 border-gray-200">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="mb-4 md:mb-0">
            <div className="mb-4">
              <Link to="/">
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
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Affiliate Program
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Press Kit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Account
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Help
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Customer Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
              Legals
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-base text-gray-600 hover:text-blue-600"
                >
                  Licensing
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
