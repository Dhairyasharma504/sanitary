import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.h3``;

function Subtitle({ hasTextBold, children, hasTextWhite, ...props }) {
  return (
    <Wrapper
      className={` md:leading-10 xl:leading-tight leading-6 md:text-3xl  ${
        hasTextBold ? 'font-bold' : 'font-semibold'
      }
      ${
        hasTextWhite ? ' text-lightShade text-lg' : 'text-brand text-xl'
      } capitalize font-primary `}
      {...props}
    >
      {children}
    </Wrapper>
  );
}

export default Subtitle;
