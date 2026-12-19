import { Icon } from './Icon';
import './Card.css';

export const Card = ({ 
  children, 
  variant = 'default', 
  padding = 'md',
  hover = false,
  gradient = false,
  glass = false,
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
    gradient ? 'card-gradient' : '',
    glass ? 'glass-card' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classes} 
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }} : undefined}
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
}) => {
  // Ensure trend is a valid number
  const trendValue = typeof trend === 'number' && !isNaN(trend) ? trend : undefined;
  
  return (
    <Card variant={variant} className={`stat-card ${className}`} padding="md">
      <div className="stat-card-content">
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-value">
          {icon && (
            <span className="stat-card-icon" aria-hidden="true">
              {typeof icon === 'string' ? <Icon name={icon} size={18} /> : icon}
            </span>
          )}
          {value}
        </div>
        {trendValue !== undefined && (
          <div className={`stat-card-trend ${trendValue >= 0 ? 'positive' : 'negative'}`}>
            <span>{trendValue >= 0 ? '↑' : '↓'} {Math.abs(trendValue)}%</span>
            {trendLabel && <span>{trendLabel}</span>}
          </div>
        )}
      </div>
    </Card>
  );
};

// Gradient variant cards
export const GradientCard = ({ children, gradient = 'primary', className = '', ...props }) => (
  <Card variant="gradient" className={`gradient-card gradient-${gradient} ${className}`} {...props}>
    {children}
  </Card>
);

// Glassmorphism card
export const GlassCard = ({ children, strong = false, className = '', ...props }) => (
  <Card variant="glass" className={`glass-card ${strong ? 'glass-strong' : ''} ${className}`} {...props}>
    {children}
  </Card>
);