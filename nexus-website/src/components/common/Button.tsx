import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'gold' | 'outline-dark' | 'outline-light';

interface SharedProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

function getVariantClasses(variant: ButtonVariant): string {
  switch (variant) {
    case 'gold':
      return 'btn-gold';
    case 'outline-dark':
      return 'border border-white/20 bg-white/5 text-white backdrop-blur hover:border-[#D4AF37]/60 hover:bg-white/10';
    case 'outline-light':
      return 'border border-[#0B0D10]/15 text-[#0B0D10] hover:border-[#D4AF37] hover:bg-[#0B0D10] hover:text-[#F5D77F]';
  }
}

export function Button(props: ButtonProps | AnchorButtonProps) {
  const { variant = 'gold', children, className = '', ...rest } = props;
  const classes =
    `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition ${getVariantClasses(variant)} ${className}`.trim();

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
