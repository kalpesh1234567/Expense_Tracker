import React from 'react';
import { LayoutDashboard, Receipt, Wallet, FolderOpen, PieChart, X, Landmark } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'expenses', label: 'Expenses', icon: Receipt },
    { id: 'income', label: 'Income', icon: Wallet },
    { id: 'categories', label: 'Categories', icon: FolderOpen },
    { id: 'reports', label: 'Reports', icon: PieChart }
  ];

  const handleItemClick = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-logo">
        <Landmark size={26} color="var(--primary)" />
        <span className="sidebar-logo-text">Apex Finance</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`sidebar-item btn-secondary ${isActive ? 'active' : ''}`}
              style={{
                background: isActive ? 'var(--grad-primary)' : 'transparent',
                border: 'none',
                width: '100%',
                justifyContent: 'flex-start',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p>Apex Expense Tracker</p>
        <p style={{ fontSize: '10px', marginTop: '4px', opacity: 0.6 }}>v1.0.0 (UI Prototype)</p>
      </div>
    </aside>
  );
}
