import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  to?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ to = '/', size = 'md' }) => {
  const sizeClass =
    size === 'sm'
      ? 'text-[22px]'
      : size === 'lg'
        ? 'text-[30px]'
        : 'text-[26px]';

  const dotSize =
    size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-2.5 h-2.5' : 'w-2 h-2';

  return (
    <Link
      to={to}
      className={`inline-flex items-baseline gap-1.5 font-extrabold tracking-tight select-none group ${sizeClass}`}
      aria-label="zdots jobs home"
    >
      <span className="text-white">zdots</span>
      <span className="text-[#3A5DFF] inline-flex items-baseline">
        jobs
        <span
          className={`inline-block rounded-full bg-[#3A5DFF] ml-1 ${dotSize} transition-transform duration-200 group-hover:scale-125`}
        />
      </span>
    </Link>
  );
};
