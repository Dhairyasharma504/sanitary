import React from 'react';

function Description({ children, fontWeight, textLight, fontSecondary }) {
  return (
    <p
      className={`md:leading-7 leading-7 ${
        fontWeight ? ' font-medium' : ' font-normal'
      }
        ${textLight ? ' text-lightShade' : 'text-primary'}

        ${fontSecondary ? 'font-secondary' : ' font-primary'}

         text-sm  `}
    >
      {children}
    </p>
  );
}

export default Description;
