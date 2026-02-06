import React from 'react';
import type { IconProps } from './CloseIcon';

export const EyeOffIcon: React.FC<IconProps> = ({
  width = 20,
  height = 20,
  className = '',
  color = 'currentColor',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M14.95 14.95C13.525 16.025 11.825 16.667 10 16.667C5 16.667 1.667 10 1.667 10C2.758 8.008 4.192 6.392 5.842 5.258M8.25 3.533C8.817 3.417 9.4 3.333 10 3.333C15 3.333 18.333 10 18.333 10C17.8 10.942 17.175 11.808 16.475 12.592M11.767 11.767C11.5384 12.0123 11.2614 12.2093 10.9527 12.3463C10.6441 12.4834 10.3103 12.5578 9.9715 12.5651C9.6327 12.5724 9.29618 12.5125 8.982 12.3892C8.66783 12.2659 8.38267 12.0817 8.14371 11.8478C7.90475 11.614 7.71541 11.3349 7.5864 11.0253C7.45739 10.7157 7.39163 10.3821 7.39318 10.0454C7.39473 9.70876 7.46357 9.37576 7.5955 9.06738C7.72744 8.759 7.91955 8.48153 8.16 8.25M2.5 2.5L17.5 17.5"
        stroke={color}
        strokeWidth="1.667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
