import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes } from 'react';

interface LiveProjectButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label?: string;
}

export function LiveProjectButton({
  label = 'Live Project',
  href = '#projects',
  className = '',
  ...props
}: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base whitespace-nowrap transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`}
      {...props}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 shrink-0" />
    </a>
  );
}
