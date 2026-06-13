import React, { useState, useEffect } from 'react';
import { StatCard } from '../components/StatCard';
import { PieChart, LineChart } from '../components/Charts';
import { StatCardSkeleton, ChartSkeleton, TableSkeleton } from '../components/Skeleton';
import { expenseService } from '../services/expenseService';
import { incomeService } from '../services/incomeService';
import { reportService } from '../services/reportService';
import { Plus, Minus, ArrowRight, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function Dashboard({ setActiveTab, triggerAddExpense }) {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, currentBalance: 0 });
  const [categoryBreakdown, setCategoryBreakdown] = useState([]);
  const [trends, setTrends] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch report summary
      const summary = await reportService.getSummary();
      const category = await reportService.getCategoryBreakdown();
      const trends = await reportService.getMonthlyTrends();

      setSummary(summary);
      setCategoryBreakdown(category);
      setTrends(trends);

      // Fetch expenses & incomes to compile recent list
      const expenses = await expenseService.getExpenses();
      const incomes = await incomeService.getIncomes();

      // Combine and label
      const combined = [
        ...expenses.map(e => ({ ...e, type: 'expense' })),
        ...incomes.map(i => ({ ...i, type: 'income' }))
      ];

      // Sort by date desc
      combined.sort((a, b) => new Date(b.date) - new Date(a.date));

      // Limit to 5
      setRecentTransactions(combined.slice(0, 5));
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="page-title-area">
          <h1>Dashboard</h1>
          <span className="page-subtitle">Welcome back! Here's a summary of your financial health.</span>
        </div>
        <button className="btn btn-primary" onClick={triggerAddExpense}>
          <Plus size={18} />
          New Transaction
        </button>
      </div>

      {/* Stats Summary Cards */}
      {loading ? (
        <div className="stat-cards-grid">
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
      ) : (
        <div className="stat-cards-grid">
          <StatCard
            title="Current Balance"
            value={summary.currentBalance}
            type="primary"
          />
          <StatCard
            title="Total Income"
            value={summary.totalIncome}
            type="success"
          />
          <StatCard
            title="Total Expenses"
            value={summary.totalExpense}
            type="danger"
          />
        </div>
      )}

      {/* Visual Charts Section */}
      <div className="charts-grid">
        {loading ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>Monthly Spending Trend</h3>
              <div className="chart-container">
                <LineChart
                  data={trends}
                  dataKey="expense"
                  color="var(--primary)"
                  labelsKey="label"
                />
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>Expense by Category</h3>
              <div className="chart-container">
                <PieChart
                  data={categoryBreakdown.filter(c => c.amount > 0)}
                  valueKey="amount"
                  nameKey="name"
                  colorKey="color"
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Recent Transactions List */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Recent Transactions</h3>
          <button
            className="btn btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.875rem' }}
            onClick={() => setActiveTab('expenses')}
          >
            View All Expenses
            <ArrowRight size={14} style={{ marginLeft: '4px' }} />
          </button>
        </div>

        {loading ? (
          <TableSkeleton rows={5} cols={4} />
        ) : recentTransactions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Wallet size={32} />
            </div>
            <h4 className="empty-state-title">No transactions recorded yet</h4>
            <p className="empty-state-description">Add an income or an expense to see your recent transactions list populate.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Category / Source</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => {
                  const isExpense = tx.type === 'expense';
                  return (
                    <tr key={tx.id}>
                      <td style={{ fontWeight: '500' }}>{tx.title}</td>
                      <td>
                        <span className={`badge ${isExpense ? 'badge-expense' : 'badge-income'}`}>
                          {isExpense ? tx.category?.name : 'Income'}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {new Date(tx.date).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td style={{
                        fontWeight: '700',
                        color: isExpense ? 'var(--danger)' : 'var(--success)'
                      }}>
                        {isExpense ? '-' : '+'}${Number(tx.amount).toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
