import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './ui.module.scss';

type CommonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost';
  full?: boolean;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClass = {
  primary: styles.buttonPrimary,
  secondary: styles.buttonSecondary,
  dark: styles.buttonDark,
  ghost: styles.buttonGhost
};

export const Button = ({ children, variant = 'primary', full = false, className = '', ...props }: ButtonProps) => {
  const classes = [styles.button, variantClass[variant], full ? styles.buttonFull : '', className].filter(Boolean).join(' ');

  if ('href' in props && props.href) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
};
