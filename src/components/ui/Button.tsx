import React, { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, 'ref'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
  href?: string;
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', children, icon, href, className = '', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-pink-600 focus:ring-orange-500",
      secondary: "bg-[#0a1628] text-white hover:bg-[#112340] focus:ring-[#0a1628] shadow-md hover:shadow-lg",
      outline: "bg-transparent border-2 border-[#0a1628] text-[#0a1628] hover:bg-[#0a1628] hover:text-white focus:ring-[#0a1628]",
      ghost: "bg-transparent text-[#0a1628] hover:bg-gray-100 focus:ring-gray-200"
    };

    const sizes = {
      sm: "text-sm px-4 py-2 gap-1.5",
      md: "text-base px-6 py-3 gap-2",
      lg: "text-lg px-8 py-4 gap-2.5"
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
    
    const content = (
      <>
        {children}
        {icon && <span className="ml-1">{icon}</span>}
      </>
    );

    if (href) {
      return (
        <Link to={href} className={classes} ref={ref as React.Ref<HTMLAnchorElement>}>
          {content}
        </Link>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...props}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
