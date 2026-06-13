import React, { useState, useEffect } from 'react';
import { expenseService } from '../services/expenseService';
import { categoryService } from '../services/categoryService';
import { ExpenseForm } from '../components/ExpenseForm';
import { TableSkeleton } from '../components/Skeleton';
import { Plus, Search, Edit2, Trash2, Calendar, Filter, X, ArrowUpDown } from 'lucide-react';

export default function Expenses({ addNotification, refreshTrigger, setRefreshTrigger }) {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter/Sort States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState('date-desc'); // date-desc, date-asc, amount-desc, amount-asc

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deletingExpense, setDeletingExpense] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await expenseService.getExpenses();
      const cats = await categoryService.getCategories();
      setExpenses(data);
      setCategories(cats);
    } catch (err) {
      addNotification('Failed to load expense records.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [refreshTrigger]);

  // Handle CRUD submissions
  const handleAddSubmit = async (formData) => {
    try {
      setFormLoading(true);
      const newExp = await expenseService.createExpense(formData);
      setExpenses(prev => [...prev, newExp]);
      setShowAddModal(false);
      addNotification('Expense added successfully!', 'success');
      setRefreshTrigger(p => p + 1); // trigger dashboard update
    } catch (err) {
      addNotification(err.message || 'Failed to create expense', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditSubmit = async (formData) => {
    try {
      setFormLoading(true);
      const updated = await expenseService.updateExpense(editingExpense.id, formData);
      setExpenses(prev => prev.map(e => e.id === editingExpense.id ? updated : e));
      setEditingExpense(null);
      addNotification('Expense updated successfully!', 'success');
      setRefreshTrigger(p => p + 1);
    } catch (err) {
      addNotification(err.message || 'Failed to update expense', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingExpense) return;
    try {
      setFormLoading(true);
      await expenseService.deleteExpense(deletingExpense.id);
      setExpenses(prev => prev.filter(e => e.id !== deletingExpense.id));
      setDeletingExpense(null);
      addNotification('Expense deleted successfully!', 'success');
      setRefreshTrigger(p => p + 1);
    } catch (err) {
      addNotification('Failed to delete expense', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setStartDate('');
    setEndDate('');
    setSortBy('date-desc');
  };

  // Filter & Sort math
  const filteredExpenses = expenses
    .filter((e) => {
      // 1. Search term match
      const term = search.toLowerCase().trim();
      const titleMatch = e.title.toLowerCase().includes(term);
      const notesMatch = e.notes ? e.notes.toLowerCase().includes(term) : false;
      const searchMatch = !term || titleMatch || notesMatch;

      // 2. Category match
      const categoryMatch =
        !selectedCategory ||
        e.category?.name === selectedCategory;

      // 3. Date range match
      let dateMatch = true;
      if (startDate) {
        dateMatch = dateMatch && e.date >= startDate;
      }
      if (endDate) {
        dateMatch = dateMatch && e.date <= endDate;
      }

      return searchMatch && categoryMatch && dateMatch;
    })
    .sort((a, b) => {
      // Sort logic
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'amount-asc':
          return a.amount - b.amount;
        case 'amount-desc':
          return b.amount - a.amount;
        default:
          return 0;
      }
    });

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="page-title-area">
          <h1>Expenses</h1>
          <span className="page-subtitle">Track, filter, and organize your outgoing expenses.</span>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          Add Expense
        </button>
      </div>

      {/* Filters Bar */}
      <div className="card" style={{ marginBottom: '24px', padding: '16px' }}>
        <div className="filters-bar">
          <div className="filters-left">
            <div className="search-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                className="form-input search-input"
                placeholder="Search description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="form-select filter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>

            <div className="date-filter-group">
              <input
                type="date"
                className="form-input date-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                placeholder="From"
                title="Start Date"
              />
              <span>to</span>
              <input
                type="date"
                className="form-input date-input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                placeholder="To"
                title="End Date"
              />
            </div>
          </div>

          <div className="filters-right">
            <select
              className="form-select filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ minWidth: '150px' }}
            >
              <option value="date-desc">Newest Date</option>
              <option value="date-asc">Oldest Date</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>

            {(search || selectedCategory || startDate || endDate) && (
              <button className="btn btn-secondary" onClick={clearFilters} style={{ padding: '8px' }} title="Clear Filters">
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Content */}
      {loading ? (
        <TableSkeleton rows={8} cols={6} />
      ) : filteredExpenses.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <Search size={32} />
            </div>
            <h4 className="empty-state-title">No expenses found</h4>
            <p className="empty-state-description">Try adjusting your search query, selecting another category, or changing the date ranges.</p>
            {(search || selectedCategory || startDate || endDate) && (
              <button className="btn btn-secondary" onClick={clearFilters}>
                Reset Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Notes</th>
                <th>Amount</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((exp) => (
                <tr key={exp.id}>
                  <td style={{ fontWeight: '600' }}>{exp.title}</td>
                  <td>
                    <span className="badge badge-expense">
                      {exp.category?.name}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    {new Date(exp.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {exp.notes || <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic' }}>No notes</span>}
                  </td>
                  <td style={{ fontWeight: '700', color: 'var(--danger)' }}>
                    -${Number(exp.amount).toFixed(2)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <button className="btn btn-icon" onClick={() => setEditingExpense(exp)} title="Edit Expense">
                        <Edit2 size={16} />
                      </button>
                      <button className="btn btn-icon btn-icon-danger" onClick={() => setDeletingExpense(exp)} title="Delete Expense">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in">
            <div className="modal-header">
              <h3 className="modal-title">Add New Expense</h3>
              <button className="modal-close-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <ExpenseForm
                categories={categories}
                onSubmit={handleAddSubmit}
                onCancel={() => setShowAddModal(false)}
                loading={formLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingExpense && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in">
            <div className="modal-header">
              <h3 className="modal-title">Edit Expense</h3>
              <button className="modal-close-btn" onClick={() => setEditingExpense(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <ExpenseForm
                expense={editingExpense}
                categories={categories}
                onSubmit={handleEditSubmit}
                onCancel={() => setEditingExpense(null)}
                loading={formLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingExpense && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h3 className="modal-title" style={{ color: 'var(--danger)' }}>Confirm Delete</h3>
              <button className="modal-close-btn" onClick={() => setDeletingExpense(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Are you sure you want to delete the expense <strong>"{deletingExpense.title}"</strong> for <strong>${Number(deletingExpense.amount).toFixed(2)}</strong>?
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeletingExpense(null)} disabled={formLoading}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleDeleteConfirm} disabled={formLoading}>
                {formLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
