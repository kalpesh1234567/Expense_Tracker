import React from 'react';

export const StatCardSkeleton = () => {
  return (
    <div className="card skeleton-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ flex: 1 }}>
        <div className="skeleton skeleton-text" style={{ width: '40%', height: '12px', marginBottom: '8px' }}></div>
        <div className="skeleton skeleton-title" style={{ width: '70%', height: '28px', marginBottom: '8px' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '30%', height: '10px' }}></div>
      </div>
      <div className="skeleton skeleton-avatar" style={{ borderRadius: '8px' }}></div>
    </div>
  );
};

export const TableSkeleton = ({ rows = 5, cols = 5 }) => {
  return (
    <div className="table-container" style={{ border: 'none' }}>
      <div className="skeleton-table-header" style={{ display: 'flex', gap: '20px', padding: '16px', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)' }}>
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} className="skeleton" style={{ flex: 1, height: '16px' }}></div>
        ))}
      </div>
      <div className="skeleton-table-body">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} style={{ display: 'flex', gap: '20px', padding: '16px', borderBottom: '1px solid var(--border-color)', alignItems: 'center' }}>
            {Array.from({ length: cols }).map((_, j) => (
              <div key={j} className="skeleton" style={{ flex: 1, height: '14px' }}></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const ChartSkeleton = () => {
  return (
    <div className="card" style={{ height: '380px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="skeleton" style={{ width: '120px', height: '18px' }}></div>
        <div className="skeleton" style={{ width: '80px', height: '18px' }}></div>
      </div>
      <div className="skeleton skeleton-rect" style={{ flex: 1, borderRadius: 'var(--radius-md)' }}></div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
        <div className="skeleton" style={{ width: '50px', height: '10px' }}></div>
        <div className="skeleton" style={{ width: '50px', height: '10px' }}></div>
        <div className="skeleton" style={{ width: '50px', height: '10px' }}></div>
      </div>
    </div>
  );
};

export const CategoryListSkeleton = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px' }}>
          <div className="skeleton skeleton-avatar" style={{ borderRadius: '50%' }}></div>
          <div style={{ flex: 1 }}>
            <div className="skeleton" style={{ width: '60%', height: '14px', marginBottom: '8px' }}></div>
            <div className="skeleton" style={{ width: '40%', height: '10px' }}></div>
          </div>
          <div className="skeleton" style={{ width: '24px', height: '24px', borderRadius: '4px' }}></div>
        </div>
      ))}
    </div>
  );
};
