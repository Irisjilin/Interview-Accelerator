import React from 'react';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  onClick,
  interactive = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'relative rounded-card bg-gradient-card',
        'border border-lavender-400/20',
        'backdrop-blur-md bg-opacity-30',
        'shadow-glass',
        interactive && 'cursor-pointer transition-all duration-300 hover:shadow-card-hover hover:border-lavender-400/40',
        className
      )}
    >
      {children}
    </div>
  );
};

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
}) => {
  const baseStyles = 'font-medium rounded-card transition-all duration-300 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-lavender-500 text-white hover:bg-lavender-600 hover:shadow-card-hover disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'bg-lavender-400/20 text-lavender-100 hover:bg-lavender-400/30 border border-lavender-400/30',
    outline: 'border-2 border-lavender-500 text-lavender-400 hover:bg-lavender-500/10',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );
};

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: 'text' | 'email' | 'phone' | 'textarea';
  disabled?: boolean;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  disabled = false,
  className,
}) => {
  const baseStyles = 'w-full rounded-card bg-dark-purple-300/30 border border-lavender-400/20 px-4 py-3 text-white placeholder-lavender-400/50 transition-all duration-300 focus:outline-none focus:border-lavender-400/60 focus:ring-2 focus:ring-lavender-500/30';
  
  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium text-lavender-200">{label}</label>}
      {type === 'textarea' ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={clsx(baseStyles, className, 'resize-none min-h-32')}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={clsx(baseStyles, className)}
        />
      )}
    </div>
  );
};
