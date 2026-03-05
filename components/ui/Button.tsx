import React from "react";

interface ButtonProps {
  text: string;
  type?: "button" | "submit";
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  text,
  type = "button",
  isLoading = false,
}) => {
  return (
    <button
      type={type}
      className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
      disabled={isLoading}
    >
      {isLoading ? "Loading..." : text}
    </button>
  );
};

export default Button;