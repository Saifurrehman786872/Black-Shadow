import React from "react";

const Button = ({ text = "Click Me", href, onClick, className = "" }) => {
  const baseStyles =
    "bg-[#006164] text-white px-6 py-3 hover:bg-[#212936] transition transform skew-x-[-20deg]";

  return href ? (
    <a href={href} className={`${baseStyles} ${className}`} onClick={onClick}>
      <span className="block transform font-medium font-roboto text-[16px] skew-x-[20deg]">
        {text}
      </span>
    </a>
  ) : (
    <button className={`${baseStyles} ${className}`} onClick={onClick}>
      <span className="block transform font-medium font-roboto text-[16px] skew-x-[20deg]">
        {text}
      </span>
    </button>
  );
};

export default Button;
