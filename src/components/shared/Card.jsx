// Small building blocks shared by the Climate, Risks and About pages

export function PageHeader({ title, children }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
      {children && <p className="text-ink/70 mt-1 max-w-3xl">{children}</p>}
    </div>
  );
}

export function Card({ title, subtitle, children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm border border-forest/20 ${className}`}>
      {title && <h3 className="text-lg font-semibold text-ink">{title}</h3>}
      {subtitle && <p className="text-sm text-ink/60 mt-1">{subtitle}</p>}
      <div className={title || subtitle ? "mt-4" : ""}>{children}</div>
    </div>
  );
}

export function Note({ children }) {
  return <p className="text-xs text-ink/50 mt-4 pt-4 border-t border-forest/10">{children}</p>;
}
