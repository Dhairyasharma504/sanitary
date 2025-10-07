import React from 'react';

function SelectDropDown({
  options = [],
  onSubmit,
  handleBlur,
  value,
  error,
  label,
  placeholder,
  ...props
}) {
  return (
    <div className="field">
      {label && <label className="label text-brand  capitalize">{label}</label>}
      <div className="control is-expanded">
        <div className="select has-width-full">
          <select
            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 pr-2"
            {...props}
            onChange={onSubmit}
            onBlur={handleBlur}
            value={value}
          >
            <option value="None">{placeholder || 'Select dropdown'}</option>
            {options.map((item, i) => (
              <option key={item.id || i} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        {error && <p className="text-red-400">{error}</p>}
      </div>
    </div>
  );
}

export default SelectDropDown;
