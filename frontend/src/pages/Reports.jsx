import React, { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';
import { BarChart, PieChart, LineChart } from '../components/Charts';
import { ChartSkeleton, TableSkeleton } from '../components/Skeleton';
import { Download, Calendar, TrendingUp, DollarSign, Percent } from 'lucide-react';

export default function Reports({ refreshTrigger }) {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, currentBalance: 0 });
  const [categories, setCategories] = useState([]);
  const [trends, setTrends] = useState([]);

  const loadReportData = async () => {
    try {
      setLoading(true);
      const [summaryData, categoryData, trendData] = await Promise.all([
        reportService.getSummary(),
        reportService.getCategoryBreakdown(),
        reportService.getMonthlyTrends()
      ]);

      setSummary(summaryData);
      setCategories(categoryData);
      setTrends(trendData);
    } catch (err) {
      console.error("Failed to load reports:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReportData();
  }, [refreshTrigger]);

  const savingsRate = summary.totalIncome > 0
    ? ((summary.currentBalance / summary.totalIncome) * 100).toFixed(1)
    : 0;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="page-title-area">
          <h1>Financial Reports</h1>
          <span className="page-subtitle">Deep dive analytics, spending breakdowns, and savings trajectories.</span>
        </div>
        <button
          className="btn btn-secondary"
          onClick={async () => {
            try {
              await reportService.downloadPdfReport();
            } catch (error) {
              console.error("PDF Download Failed:", error);
              alert("Unable to download PDF");
            }
          }}
        >
          <Download size={16} />
          Export Statement
        </button>
      </div>

      {/* Top Cards for Report Context */}
      <div className="stat-cards-grid" style={{ marginBottom: '24px' }}>
        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Net Savings</span>
            <span className="stat-value" style={{ color: summary.currentBalance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              ${summary.currentBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            <span className="stat-change up" style={{ color: 'var(--text-secondary)' }}>
              Remaining after expenses
            </span>
          </div>
          <div className="stat-icon-container" style={{ backgroundColor: 'var(--info-light)', color: 'var(--info)' }}>
            <DollarSign size={20} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Savings Rate</span>
            <span className="stat-value">
              {savingsRate}%
            </span>
            <span className="stat-change up" style={{ color: 'var(--text-secondary)' }}>
              Percentage of income saved
            </span>
          </div>
          <div className="stat-icon-container" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
            <Percent size={20} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Monthly Average Spent</span>
            <span className="stat-value">
              ${(summary.totalExpense / (trends.length || 1)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
            <span className="stat-change up" style={{ color: 'var(--text-secondary)' }}>
              Averaged over logged periods
            </span>
          </div>
          <div className="stat-icon-container" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <TrendingUp size={20} />
          </div>
        </div>
      </div>

      {/* Charts Display Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        {loading ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : (
          <>
            {/* Income vs Expenses - Dual Bar Chart */}
            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>Income vs Expense Comparison</h3>
              <div className="chart-container" style={{ height: '260px' }}>
                <BarChart
                  data={trends}
                  dataKeys={['income', 'expense']}
                  colors={['var(--success)', 'var(--danger)']}
                  labelsKey="label"
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                  <span style={{ width: '10px', height: '10px', backgroundColor: 'var(--success)', borderRadius: '2px' }}></span>
                  <span>Total Income</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                  <span style={{ width: '10px', height: '10px', backgroundColor: 'var(--danger)', borderRadius: '2px' }}></span>
                  <span>Total Expenses</span>
                </div>
              </div>
            </div>

            {/* Category spending breakdowns - Pie Chart */}
            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>Category-Wise Spending Share</h3>
              <div className="chart-container" style={{ height: '260px' }}>
                <PieChart
                  data={categories.filter(c => c.amount > 0)}
                  valueKey="amount"
                  nameKey="name"
                  colorKey="color"
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Trends Line Chart */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '20px' }}>Monthly Expense Trajectory</h3>
        {loading ? (
          <ChartSkeleton />
        ) : (
          <div className="chart-container" style={{ height: '280px' }}>
            <LineChart
              data={trends}
              dataKey="expense"
              color="var(--primary)"
              labelsKey="label"
            />
          </div>
        )}
      </div>

      {/* Categories Breakdown Table */}
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Category Spending Summary</h3>
        {loading ? (
          <TableSkeleton rows={4} cols={4} />
        ) : categories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>No data available</div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Category</th>

                  <th style={{ textAlign: 'right' }}>Total Expenses</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, idx) => (
                  <tr key={idx}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: cat.color }}></span>
                        <span style={{ fontWeight: '600' }}>{cat.name}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <div style={{
                          flex: 1,
                          height: '6px',
                          backgroundColor: 'var(--bg-app)',
                          borderRadius: '3px',
                          overflow: 'hidden',
                          maxWidth: '100px'
                        }}>
                          <div style={{
                            height: '100%',
                            width: `${(cat.amount / summary.totalExpense) * 100}%`,
                            backgroundColor: cat.color
                          }}></div>
                        </div>

                        <span style={{
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)'
                        }}>
                          {((cat.amount / summary.totalExpense) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td style={{ fontWeight: '700', textAlign: 'right', color: 'var(--danger)' }}>
                      -${cat.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
