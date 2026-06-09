import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
};

const variantClasses = {
  primary: 'bg-black text-white hover:bg-neutral-800',
  secondary: 'bg-neutral-200 text-black hover:bg-neutral-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-xl px-4 py-2 text-sm font-medium transition ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}