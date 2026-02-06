import React, { useState, forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';
import { CloseIcon, EyeIcon, EyeOffIcon } from '../icons';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url';
  label?: string;
  error?: string;
  helperText?: string;
  clearable?: boolean;
  onClear?: () => void;
  className?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      label,
      error,
      helperText,
      clearable = false,
      onClear,
      className = '',
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [internalValue, setInternalValue] = useState(value || '');

    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const hasValue = (value !== undefined ? value : internalValue).toString().length > 0;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInternalValue(e.target.value);
      onChange?.(e);
    };

    const handleClear = () => {
      setInternalValue('');
      onClear?.();
      if (onChange) {
        const syntheticEvent = {
          target: { value: '' },
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    return (
      <div className={`${styles.inputWrapper} ${className}`}>
        {label && (
          <label className={styles.label}>
            {label}
            {props.required && <span className={styles.required}>*</span>}
          </label>
        )}
        <div className={styles.inputContainer}>
          <input
            ref={ref}
            type={inputType}
            className={`${styles.input} ${error ? styles.inputError : ''}`}
            value={value !== undefined ? value : internalValue}
            onChange={handleChange}
            {...props}
          />
          <div className={styles.iconContainer}>
            {clearable && hasValue && (
              <button
                type="button"
                className={styles.iconButton}
                onClick={handleClear}
                aria-label="Clear input"
              >
                <CloseIcon />
              </button>
            )}
            {isPassword && (
              <button
                type="button"
                className={styles.iconButton}
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeIcon /> : <EyeOffIcon />}
              </button>
            )}
          </div>
        </div>
        {(error || helperText) && (
          <span className={error ? styles.errorText : styles.helperText}>
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
