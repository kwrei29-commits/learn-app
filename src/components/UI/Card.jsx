import './Card.css';

export const Card = ({ 
  children, 
  variant = 'default', 
  padding = 'md',
  hover = false,
  className = '',
  onClick,
  ...props 
}) => {
  const classes = [
    'card',
    `card-${variant}`,
    `card-padding-${padding}`,
    hover ? 'card-hover' : '',
    onClick ? 'card-clickable' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classes} 
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`card-header ${className}`} {...props}>{children}</div>
);

export const CardBody = ({ children, className = '', ...props }) => (
  <div className={`card-body ${className}`} {...props}>{children}</div>
);

export const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`card-footer ${className}`} {...props}>{children}</div>
);

export const StatCard = ({ 
  label, 
  value, 
  icon, 
  trend, 
  trendLabel,
  variant = 'default',
  className = '' 
}) => (
  <Card variant={variant} className={`stat-card ${className}`} padding="md">
    <div className="stat-card-content">
      <div className="stat-card-label">{label}</div>
      <div className="stat-card-value">
        {icon && <span className="stat-card-icon">{icon}</span>}
        {value}
      </div>
      {trend !== undefined && (
        <div className={`stat-card-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
          <span>{trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>
          {trendLabel && <span>{trendLabel}</span>}
        </div>
      )}
    </div>
  </Card>
);