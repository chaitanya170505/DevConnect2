import React from "react";

const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
      {children}
    </div>
  );
};

export default Card;