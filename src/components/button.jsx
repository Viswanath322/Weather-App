import React from 'react';

const Button = ({ children, className = '', disabled = false, ...props }) => {
  return (
    <button
      className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed flex-center ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
