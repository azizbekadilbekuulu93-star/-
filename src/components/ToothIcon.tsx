import React from 'react';

interface ToothIconProps {
  className?: string;
}

export const ToothIcon: React.FC<ToothIconProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2C8.5 2 7 3.5 6.5 5.5s-.5 4.5-.5 5.5c0 2 .5 3 1.5 4.5.5.75 1.5 2.25 1 3.75-.5 1.5-1.5 2.25-1 2.75.5.5 1 .25 1.5-.25s1.25-1.25 1.75-2.25c.5-1 1.25-1 1.25-1s.75 0 1.25 1c.5 1 1.25 1.75 1.75 2.25s1 .75 1.5.25c.5-.5-.5-1.25-1-2.75-.5-1.5.5-3 1-3.75 1-1.5 1.5-2.5 1.5-4.5 0-1-.15-3.5-.5-5.5S15.5 2 12 2zm1-5c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm-4.5 1.5c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm7 0c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1z" />
    </svg>
  );
};
