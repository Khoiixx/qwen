import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string;
  sub: string;
  icon: ReactNode;
}

export function StatCard({ label, value, sub, icon }: StatCardProps) {
  return (
    <div className="bg-white border border-card-border rounded p-8 card-hover relative">
      <div className="absolute top-6 right-6 text-deep-blue/40">
        {icon}
      </div>
      <p className="text-label text-muted-text mb-3">{label}</p>
      <p className="font-mono text-5xl text-deep-blue mb-2">{value}</p>
      {sub && <p className="text-body-small text-muted-text">{sub}</p>}
    </div>
  );
}
