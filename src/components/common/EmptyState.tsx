import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
}

export default function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
      {icon && (
        <div className="mb-3 text-surface-300">
          {icon}
        </div>
      )}
      <h3 className="text-sm font-medium text-surface-700 mb-1">{title}</h3>
      {description && (
        <p className="text-xs text-surface-400">{description}</p>
      )}
    </div>
  );
}