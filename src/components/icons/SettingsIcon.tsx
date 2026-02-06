import type { IconProps } from './CloseIcon';

export const SettingsIcon = ({ width = 20, height = 20, className, color }: IconProps) => {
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
        d="M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z"
        stroke={color || 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 10C16 10.5 15.9 11 15.7 11.4L17.6 12.8L16.6 14.6L14.4 13.9C13.9 14.4 13.3 14.8 12.6 15.1L12.3 17.5H10.7L10.4 15.1C9.7 14.8 9.1 14.4 8.6 13.9L6.4 14.6L5.4 12.8L7.3 11.4C7.1 11 7 10.5 7 10C7 9.5 7.1 9 7.3 8.6L5.4 7.2L6.4 5.4L8.6 6.1C9.1 5.6 9.7 5.2 10.4 4.9L10.7 2.5H12.3L12.6 4.9C13.3 5.2 13.9 5.6 14.4 6.1L16.6 5.4L17.6 7.2L15.7 8.6C15.9 9 16 9.5 16 10Z"
        stroke={color || 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
