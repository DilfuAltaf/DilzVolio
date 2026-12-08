import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'subtle' | 'outline' | 'pulse';
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'subtle',
  size = 'md',
  className = '',
  icon,
}) => {
  const sizeStyles = {
    sm: "text-[10px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-0.5 gap-1.5",
  };

  const variantStyles = {
    emerald: "bg-[#141414] text-[#f5f2eb] border border-white/[0.08]",
    subtle: "bg-[#141414] text-[#827e77] border border-white/[0.06]",
    outline: "border border-white/[0.1] text-[#d4cfc5]",
    pulse: "bg-[#141414] text-[#c89b65] border border-[#c89b65]/30",
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
};
