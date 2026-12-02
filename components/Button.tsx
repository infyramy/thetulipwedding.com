import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  children, 
  className = '',
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-sans font-medium transition-colors duration-200 ease-out rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark disabled:cursor-not-allowed disabled:opacity-60";
  
  const variants = {
    primary: "bg-primaryDark text-white hover:bg-pink-700 border border-transparent disabled:bg-gray-300 disabled:text-gray-600",
    secondary: "bg-charcoal text-white hover:bg-charcoalLight border border-transparent disabled:bg-gray-300 disabled:text-gray-600",
    outline: "bg-transparent text-charcoal border border-charcoal/40 hover:bg-charcoal hover:text-white focus-visible:outline-charcoal disabled:border-gray-300 disabled:text-gray-400",
    ghost: "bg-transparent text-charcoal hover:text-primaryDark hover:bg-primary/60 disabled:text-gray-400 disabled:hover:bg-transparent",
    white: "bg-white text-charcoal hover:bg-primary/60 border border-white disabled:bg-gray-200 disabled:text-gray-500",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
