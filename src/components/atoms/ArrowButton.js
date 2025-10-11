/* eslint-disable react/button-has-type */
import Link from 'next/link';
import React from 'react';

function Button({ children }) {
  return (
    <div className="group relative inline-flex items-center overflow-hidden rounded bg-transparent border border-accent px-8 py-4 text-accent font-semibold">
      <span className="absolute -end-full transition-all duration-700 group-hover:end-4">
        <svg
          className="h-5 w-5 rtl:rotate-180  delay-300 "
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </span>

      <span className="text-sm font-secondary delay-150 transition-all duration-200 group-hover:me-4">
        {children}
      </span>
    </div>
  );
}
function ArrowButton({ children, isButton, ...props }) {
  return (
    <div>
      {isButton ? (
        <button {...props}>
          <Button>{children}</Button>
        </button>
      ) : (
        <Link href="/cars">
          <Button>{children}</Button>
        </Link>
      )}
    </div>
  );
}

export default ArrowButton;
