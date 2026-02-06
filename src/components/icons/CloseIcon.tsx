import React from 'react';

export interface IconProps {
  width?: number | string;
  height?: number | string;
  className?: string;
  color?: string;
}

export const CloseIcon: React.FC<IconProps> = ({
  width = 16,
  height = 16,
  className = '',
  color = 'currentColor',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 4L4 12M4 4L12 12"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
