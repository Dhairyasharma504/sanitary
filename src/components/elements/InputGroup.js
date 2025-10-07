import React from 'react';

function InputGroup({ label, className, error, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label
          className="block text-brand font-normal text-base capitalize"
          htmlFor="Name"
        >
          {label}
        </label>
      )}
      <input
        type=""
        placeholder=""
        className={`placeholder-primary text-ellipsis overflow-hidden w-full text-xs !border-b border-b-primary focus:outline-none  !focus:border-b-brand py-2 ${className} `}
        {...props}
      />

      {error && <p className="text-sm mt-2 text-red-400">{error}</p>}
    </div>
  );
}

export default InputGroup;
