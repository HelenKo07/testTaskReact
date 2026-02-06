import type { IconProps } from './CloseIcon';

export const WarningIcon = ({ width = 20, height = 20, className, color }: IconProps) => {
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
        d="M0 20H20L10 0L0 20ZM11 17H9V15H11V17ZM11 13H9V9H11V13Z"
        fill={color || 'currentColor'}
      />
    </svg>
  );
};
