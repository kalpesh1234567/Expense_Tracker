import React from 'react';
import { DollarSign, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

export const StatCard = ({ title, value, change, type = 'primary' }) => {
  // Select icon based on type
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <ArrowUpRight size={20} />;
      case 'danger':
        return <ArrowDownRight size={20} />;
      default:
        return <Wallet size={20} />;
    }
  };

  return (
    <div className="card stat-card animate-scale-in" style={{ transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)' }}>
      <div className="stat-info">
        <span className="stat-label">{title}</span>
        <span className="stat-value">
          ${typeof value === 'number' ? value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value}
        </span>
        {change !== undefined && (
          <span className={`stat-change ${change >= 0 ? 'up' : 'down'}`}>
            {change >= 0 ? '+' : ''}
            {change}% vs last month
          </span>
        )}
      </div>
      <div className={`stat-icon-container ${type}`}>
        {getIcon()}
      </div>
    </div>
  );
};
