import React from 'react';

function Button(props) {
  const { isTransparent, isFullWidth, children, ...otherProps } = props;
  return (
    <button
      type="button"
      className={`${
        isTransparent
          ? ' bg-transparent border font-semibold md:px-6 py-2 px-4 border-accent transition duration-150 ease-in-out hover:bg-primary  text-accent hover:text-brand'
          : 'text-lightShade bg-brand  rounded md:px-6 md:py-3 py-2 px-4 transition duration-150 ease-in-out hover:bg-brand/90'
      }  ${
        isFullWidth ? 'w-full uppercase' : ' w-auto capitalize'
      }  text-base font-secondary `}
      {...otherProps}
    >
      {children}
    </button>
  );
}

export default Button;
