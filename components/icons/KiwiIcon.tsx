import React from 'react';

export const KiwiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g fill="currentColor">
      {/* Body */}
      <path d="M50,30 C80,30 90,55 80,80 C70,100 30,100 20,80 C10,55 20,30 50,30 Z" />
      {/* Beak */}
      <path d="M18,78 C5,70 0,55 15,48 C20,55 25,70 18,78 Z" />
    </g>
  </svg>
);
