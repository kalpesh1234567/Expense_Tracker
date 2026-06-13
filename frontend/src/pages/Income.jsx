import React, { useState, useEffect } from 'react';
import { incomeService } from '../services/incomeService';
import { IncomeForm } from '../components/IncomeForm';
import { TableSkeleton } from '../components/Skeleton';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';

export default function Income({ addNotification, refreshTrigger, setRefreshTrigger }) {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter & Search
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);
  const [deletingIncome, setDeletingIncome] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await incomeService.getIncomes();
      setIncomes(data);
    } catch (err) {
      addNotification('Failed to load income records.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [refreshTrigger]);

  const handleAddSubmit = async (formData) => {
    try {
      setFormLoading(true);
      const newInc = await incomeService.createIncome(formData);
      setIncomes(prev => [...prev, newInc]);
      setShowAddModal(false);
      addNotification('Income added successfully!', 'success');
      setRefreshTrigger(p => p + 1); // trigger dashboard update
    } catch (err) {
      addNotification(err.message || 'Failed to create income record', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditSubmit = async (formData) => {
    try {
      setFormLoading(true);
      const updated = await incomeService.updateIncome(editingIncome.id, formData);
      setIncomes(prev => prev.map(i => i.id === editingIncome.id ? updated : i));
      setEditingIncome(null);
      addNotification('Income record updated successfully!', 'success');
      setRefreshTrigger(p => p + 1);
    } catch (err) {
      addNotification(err.message || 'Failed to update income record', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingIncome) return;
    try {
      setFormLoading(true);
      await incomeService.deleteIncome(deletingIncome.id);
      setIncomes(prev => prev.filter(i => i.id !== deletingIncome.id));
      setDeletingIncome(null);
      addNotification('Income record deleted successfully!', 'success');
      setRefreshTrigger(p => p + 1);
    } catch (err) {
      addNotification('Failed to delete income record', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  // Filter & Sort
  const filteredIncomes = incomes
    .filter(inc => {
      const term = search.toLowerCase().trim();
      return !term || inc.title.toLowerCase().includes(term) || (inc.notes && inc.notes.toLowerCase().includes(term));
    })
    .sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      if (sortBy === 'amount-asc') return a.amount - b.amount;
      return 0;
    });

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="page-title-area">
          <h1>Income Management</h1>
          <span className="page-subtitle">Track, filter, and document your incoming earnings.</span>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          Add Income
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '24px', padding: '16px' }}>
        <div className="filters-bar">
          <div className="filters-left">
            <div className="search-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                className="form-input search-input"
                placeholder="Search income source..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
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
          </div>
        </div>
      </div>

      {/* Table Content */}
      {loading ? (
        <TableSkeleton rows={6} cols={5} />
      ) : filteredIncomes.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <Search size={32} />
            </div>
            <h4 className="empty-state-title">No income records found</h4>
            <p className="empty-state-description">Try adjusting your search criteria, or add a new income source above.</p>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Income Source</th>
                <th>Date</th>
                <th>Notes</th>
                <th>Amount</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredIncomes.map((inc) => (
                <tr key={inc.id}>
                  <td style={{ fontWeight: '600' }}>{inc.title}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    {new Date(inc.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {inc.notes || <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic' }}>No notes</span>}
                  </td>
                  <td style={{ fontWeight: '700', color: 'var(--success)' }}>
+${Number(inc.amount).toFixed(2)}                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <button className="btn btn-icon" onClick={() => setEditingIncome(inc)} title="Edit Income">
                        <Edit2 size={16} />
                      </button>
                      <button className="btn btn-icon btn-icon-danger" onClick={() => setDeletingIncome(inc)} title="Delete Income">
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
              <h3 className="modal-title">Add New Income</h3>
              <button className="modal-close-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <IncomeForm
                onSubmit={handleAddSubmit}
                onCancel={() => setShowAddModal(false)}
                loading={formLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingIncome && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in">
            <div className="modal-header">
              <h3 className="modal-title">Edit Income</h3>
              <button className="modal-close-btn" onClick={() => setEditingIncome(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <IncomeForm
                income={editingIncome}
                onSubmit={handleEditSubmit}
                onCancel={() => setEditingIncome(null)}
                loading={formLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingIncome && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h3 className="modal-title" style={{ color: 'var(--danger)' }}>Confirm Delete</h3>
              <button className="modal-close-btn" onClick={() => setDeletingIncome(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Are you sure you want to delete the income source <strong>"{deletingIncome.title}"</strong> for <strong>${Number(deletingIncome.amount).toFixed(2)}</strong>?
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeletingIncome(null)} disabled={formLoading}>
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
