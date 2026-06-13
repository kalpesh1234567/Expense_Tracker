import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Income from './pages/Income';
import Categories from './pages/Categories';
import Reports from './pages/Reports';
import { NotificationContainer } from './components/Notification';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Success/Error Notification triggers
  const addNotification = (message, type = 'success', title = null) => {
    const id = Date.now().toString();
    setNotifications((prev) => [...prev, { id, type, message, title }]);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Helper to open Add Expense directly from Dashboard
  const triggerAddExpenseFromDashboard = () => {
    setActiveTab('expenses');
    // We can delay slightly to let the page mount, then trigger modal
    setTimeout(() => {
      // Find add button on expenses page or pass trigger state
      const addButton = document.querySelector('.page-header button');
      if (addButton) addButton.click();
    }, 100);
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            setActiveTab={setActiveTab}
            triggerAddExpense={triggerAddExpenseFromDashboard}
          />
        );
      case 'expenses':
        return (
          <Expenses
            addNotification={addNotification}
            refreshTrigger={refreshTrigger}
            setRefreshTrigger={setRefreshTrigger}
          />
        );
      case 'income':
        return (
          <Income
            addNotification={addNotification}
            refreshTrigger={refreshTrigger}
            setRefreshTrigger={setRefreshTrigger}
          />
        );
      case 'categories':
        return (
          <Categories
            addNotification={addNotification}
            refreshTrigger={refreshTrigger}
            setRefreshTrigger={setRefreshTrigger}
          />
        );
      case 'reports':
        return (
          <Reports
            refreshTrigger={refreshTrigger}
          />
        );
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderActivePage()}
      
      {/* Toast Notifications Panel */}
      <NotificationContainer
        notifications={notifications}
        removeNotification={removeNotification}
      />
    </Layout>
  );
}
