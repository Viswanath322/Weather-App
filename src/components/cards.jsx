import React from "react";

const Cards = ({ className = "", children }) => {
  return (
    <div
      className={`p-4 bg-white rounded-lg shadow-md border ${className}`}
    >
      {children}
    </div>
  );
};

export default Cards;
