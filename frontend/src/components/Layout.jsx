import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, Landmark } from 'lucide-react';

export default function Layout({ children, activeTab, setActiveTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Capitalize active tab for title
  const activeTitle = activeTab.charAt(0).toUpperCase() + activeTab.slice(1);

  return (
    <div className="app-container">
      {/* Mobile Menu Bar Header */}
      <header className="mobile-nav-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Landmark size={20} color="var(--primary)" />
          <span style={{ fontWeight: '700', fontSize: '1rem', letterSpacing: '-0.025em' }}>Apex Finance</span>
        </div>
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Pane */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
