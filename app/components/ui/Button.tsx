import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const baseClass = "px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 cursor-pointer";
  const variants = {
    primary: "bg-[#c84b31] text-white hover:bg-[#9e2a1d]",
    secondary: "bg-stone-200 text-stone-700 hover:bg-stone-300",
  };

  return (
    <button className={`${baseClass} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

// Экспортируем отдельной строкой в самом низу для надежности сборщика
export default Button;
