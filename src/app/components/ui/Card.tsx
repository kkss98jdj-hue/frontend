import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  hover?: boolean;
  bordered?: boolean;
}

export default function Card({
  children,
  className = '',
  title,
  subtitle,
  actions,
  footer,
  hover = false,
  bordered = true,
}: CardProps) {
  return (
    <div className={`
      bg-white rounded-2xl ${bordered ? 'border border-earth-100' : ''}
      ${hover ? 'hover:border-organic-300 hover:shadow-lg transition-all duration-200' : ''}
      overflow-hidden ${className}
    `}>
      {(title || subtitle || actions) && (
        <div className="px-6 py-5 border-b border-earth-50">
          <div className="flex items-center justify-between">
            <div>
              {title && (
                <h3 className="text-lg font-semibold text-earth-900">{title}</h3>
              )}
              {subtitle && (
                <p className="text-sm text-earth-600 mt-1">{subtitle}</p>
              )}
            </div>
            {actions && (
              <div className="flex items-center space-x-2">{actions}</div>
            )}
          </div>
        </div>
      )}
      <div className="p-6">{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-earth-50 bg-earth-50/50">
          {footer}
        </div>
      )}
    </div>
  );
}