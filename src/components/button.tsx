import styles from './button.module.css';
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const Button = ({ children, variant = 'default', onClick, type = 'button', disabled }: ButtonProps) => {
  const variantClass = styles[variant] ?? styles.default;
  return (
    <button
      className={`${styles.button} ${variantClass}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
