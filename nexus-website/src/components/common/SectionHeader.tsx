interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'center' | 'left';
  variant?: 'light' | 'dark';
  titleClassName?: string;
  descriptionClassName?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  variant = 'light',
  titleClassName = 'sm:text-5xl',
  descriptionClassName = 'sm:text-lg',
  className = '',
}: SectionHeaderProps) {

  
  const isDark = variant === 'dark';
  const containerAlign =
    align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl';
  const eyebrowColor = isDark ? 'text-[#F5D77F]' : 'text-[#9E7C1E]';
  const titleColor = isDark ? 'text-white' : 'text-[#0B0D10]';
  const descriptionColor = isDark ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className={`${containerAlign} ${className}`.trim()}>
      <p
        className={`text-xs font-bold tracking-[0.18em] ${eyebrowColor} uppercase`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight ${titleColor} ${titleClassName}`.trim()}
      >
        {title}
      </h2>
      <p
        className={`mt-4 text-base ${descriptionColor} ${descriptionClassName}`.trim()}
      >
        {description}
      </p>
    </div>
  );
}
