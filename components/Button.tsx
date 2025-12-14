import React from 'react';
import { MessageCircle } from 'lucide-react';

interface ButtonProps {
  text: string;
  subtext?: string;
  href: string;
  className?: string;
  variant?: 'primary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ text, subtext, href, className = "", variant = 'primary' }) => {
  const baseStyles = "inline-flex flex-col items-center justify-center px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg active:scale-95 group";
  const variants = {
    primary: "bg-primary-600 hover:bg-primary-700 text-white shadow-primary-500/30",
    outline: "border-2 border-primary-600 text-primary-700 hover:bg-primary-50"
  };

  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span className="flex items-center gap-2 text-lg md:text-xl uppercase tracking-wide">
        {/* WhatsApp Icon in Green (#25D366) with white fill to make it pop on wine background if needed, or just green stroke */}
        <MessageCircle className="w-8 h-8 text-[#25D366] fill-white/10 animate-pulse" />
        {text}
      </span>
      {subtext && (
        <span className="text-xs md:text-sm font-medium opacity-90 mt-1">
          {subtext}
        </span>
      )}
    </a>
  );
};