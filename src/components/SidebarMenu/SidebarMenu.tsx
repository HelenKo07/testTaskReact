import React, { useState } from "react";
import styles from "./SidebarMenu.module.css";
import { CloseIcon, ChevronDownIcon } from "../icons";

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
  onClick?: () => void;
}

export interface SidebarMenuProps {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  className?: string;
}

interface MenuItemComponentProps {
  item: MenuItem;
  level: number;
  onItemClick?: (item: MenuItem) => void;
}

const MenuItemComponent: React.FC<MenuItemComponentProps> = ({
  item,
  level,
  onItemClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
    item.onClick?.();
    onItemClick?.(item);
  };

  return (
    <div className={styles.menuItemWrapper}>
      <button
        className={`${styles.menuItem} ${styles[`level${level}`]}`}
        onClick={handleClick}
        aria-expanded={hasChildren ? isExpanded : undefined}
      >
        {item.icon && <span className={styles.icon}>{item.icon}</span>}
        <span className={styles.label}>{item.label}</span>
        {hasChildren && (
          <span
            className={`${styles.chevron} ${isExpanded ? styles.chevronExpanded : ""}`}
          >
            <ChevronDownIcon />
          </span>
        )}
      </button>
      {hasChildren && (
        <div
          className={`${styles.submenu} ${isExpanded ? styles.submenuExpanded : ""}`}
        >
          <div className={styles.submenuContent}>
            {item.children!.map((child) => (
              <MenuItemComponent
                key={child.id}
                item={child}
                level={level + 1}
                onItemClick={onItemClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isOpen,
  onClose,
  title,
  className = "",
}) => {
  const handleBackdropClick = () => {
    onClose();
  };

  const handleItemClick = (item: MenuItem) => {
    if (!item.children || item.children.length === 0) {
      onClose();
    }
  };

  return (
    <>
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropVisible : ""}`}
        onClick={handleBackdropClick}
        aria-hidden="true"
      />
      <div
        className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Navigation menu"}
      >
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close menu"
          >
            <CloseIcon width={24} height={24} />
          </button>
        </div>

        <nav className={styles.menu}>
          {items.map((item) => (
            <MenuItemComponent
              key={item.id}
              item={item}
              level={0}
              onItemClick={handleItemClick}
            />
          ))}
        </nav>
      </div>
    </>
  );
};
