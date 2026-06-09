import type { ReactNode } from 'react';

interface InterestCardProps {
  icon: ReactNode;
  title: string;
  body: string;
  tag: string;
  decoration?: ReactNode;
}

export function InterestCard({ icon, title, body, tag, decoration }: InterestCardProps) {
  return (
    <div className="interest-card bg-white border border-card-border rounded-lg p-8 flex flex-col min-h-[360px] relative overflow-hidden">
      <div className="interest-card-icon text-deep-blue">{icon}</div>
      <h3 className="interest-card-title font-display font-medium text-4xl text-deep-blue tracking-tight mt-8">
        {title}
      </h3>
      <p className="text-body-small text-black leading-relaxed mt-4">{body}</p>
      <p className="text-label text-muted-text mt-auto pt-6">{tag}</p>
      {decoration && (
        <div className="absolute bottom-4 right-4 pointer-events-none">
          {decoration}
        </div>
      )}
    </div>
  );
}
