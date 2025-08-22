import React from 'react'
import clsx from 'clsx'

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  disabled = false,
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50',
    secondary: 'bg-surface text-primary border border-primary hover:bg-primary/5 focus:ring-primary/50',
    outline: 'bg-transparent text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-300/50',
    destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500/50'
  }
  
  const sizes = {
    sm: 'px-3 py-2 text-sm rounded-sm',
    md: 'px-4 py-2 text-sm rounded-md',
    lg: 'px-6 py-3 text-base rounded-md'
  }
  
  return (
    <button
      className={clsx(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}