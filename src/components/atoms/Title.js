import React from 'react';

function Title({ children, fontSecondary, textLight, smallText }) {
  return (
    <h1
      className={`
          ${smallText ? 'text-base md:text-xl ' : 'text-lg md:text-xl'}
      ${
        fontSecondary
          ? 'font-secondary font-bold'
          : 'font-primary font-semibold'
      }  ${
        textLight ? ' text-lightShade' : 'text-brand'
      }   leading-6 capitalize  `}
    >
      {children}
    </h1>
  );
}

export default Title;
