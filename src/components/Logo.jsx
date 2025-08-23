// src/components/Logo.jsx
// src/components/Logo.jsx
// src/components/Logo.jsx
import React from 'react';

function Logo({ width = '120px' }) {
  return (
    <div style={{ width }} className="flex items-center">
      <svg
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mr-3"
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#60A5FA' }} /> 
            <stop offset="100%" style={{ stopColor: '#A78BFA' }} /> 
          </linearGradient>
        </defs>
        <path
          d="M0 6C0 2.68629 2.68629 0 6 0H22C25.3137 0 28 2.68629 28 6V22C28 25.3137 25.3137 28 22 28H6C2.68629 28 0 25.3137 0 22V6Z"
          fill="url(#grad1)"
        />
        <path
          d="M8 20V8L14 14L20 8V20"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-semibold text-xl text-gray-800">MegaBlog</span>
    </div>
  );
}

export default Logo; 

