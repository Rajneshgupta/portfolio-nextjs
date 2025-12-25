"use client";

import Link from "next/link";
import React from "react";

const Button = ({
  variant = "primary",
  outline = false,
  href,
  children,
  className = "",
  rounded = "full", // 👈 new prop
  ...props
}) => {
  const baseStyle = `px-4 py-2 text-[15px] font-semibold rounded-${rounded} transition duration-200`;

  const variants = {
    primary: outline
      ? "border border-red-600 text-red-600 hover:bg-red-50"
      : "bg-red-600 text-white hover:bg-red-700",
    secondary: outline
      ? "border border-gray-600 text-gray-700 hover:bg-gray-50"
      : "bg-gray-600 text-white hover:bg-gray-700",
    green: outline
      ? "border border-green-600 text-green-600 hover:bg-green-50"
      : "bg-green-600 text-white hover:bg-green-700", // 👈 added green variant
  };

  const styles = `${baseStyle} ${variants[variant] || variants.primary} ${className}`;

  if (href && href !== "#") {
    return (
      <Link href={href} className={styles} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={styles} {...props}>
      {children}
    </button>
  );
};

export default Button;
