import React from "react";

function Button({
  children,
  type = "button",
  bgColor = "bg-gradient-to-r from-blue-500 to-purple-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/20 ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
export default Button;
