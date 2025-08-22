import React from 'react'
import clsx from 'clsx'

export function Card({ children, variant = 'default', className, ...props }) {
  const variants = {
    default: 'card',
    elevated: 'card-elevated'
  }
  
  return (
    <div 
      className={clsx(variants[variant], className)} 
      {...props}
    >
      {children}
    </div>
  )
}