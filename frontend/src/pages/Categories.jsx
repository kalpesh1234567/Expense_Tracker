import React, { useState, useEffect } from 'react';
import { categoryService } from '../services/categoryService';
import { CategoryForm } from '../components/CategoryForm';
import { CategoryListSkeleton } from '../components/Skeleton';
import { Plus, Edit2, Trash2, X, FolderOpen } from 'lucide-react';

export default function Categories({ addNotification, refreshTrigger, setRefreshTrigger }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch (err) {
      addNotification('Failed to load categories.', 'error');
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
      const newCat = await categoryService.createCategory(formData);
      setCategories(prev => [...prev, newCat]);
      setShowAddModal(false);
      addNotification('Category created successfully!', 'success');
      setRefreshTrigger(p => p + 1); // trigger dashboard updates
    } catch (err) {
      addNotification(err.message || 'Failed to create category', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditSubmit = async (formData) => {
    try {
      setFormLoading(true);
      const updated = await categoryService.updateCategory(editingCategory.id, formData);
      setCategories(prev => prev.map(c => c.id === editingCategory.id ? updated : c));
      setEditingCategory(null);
      addNotification('Category updated successfully!', 'success');
      setRefreshTrigger(p => p + 1);
    } catch (err) {
      addNotification(err.message || 'Failed to update category', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingCategory) return;
    try {
      setFormLoading(true);
      await categoryService.deleteCategory(deletingCategory.id);
      setCategories(prev => prev.filter(c => c.id !== deletingCategory.id));
      setDeletingCategory(null);
      addNotification('Category deleted successfully!', 'success');
      setRefreshTrigger(p => p + 1);
    } catch (err) {
      addNotification('Failed to delete category', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="page-title-area">
          <h1>Categories</h1>
          <span className="page-subtitle">Manage theme colors and categories for classifying your expenses.</span>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          Create Category
        </button>
      </div>

      {loading ? (
        <CategoryListSkeleton />
      ) : categories.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <FolderOpen size={32} />
            </div>
            <h4 className="empty-state-title">No categories defined</h4>
            <p className="empty-state-description">Add categories to begin tagging and sorting your expenses.</p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {categories.map((cat) => {
            return (
              <div
                key={cat.id}
                className="card animate-scale-in"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderLeft: `5px solid ${cat.color}`,
                  padding: '16px 20px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: `${cat.color}15`,
                      color: cat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <FolderOpen size={18} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600' }}>{cat.name}</h4>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    className="btn btn-icon"
                    onClick={() => setEditingCategory(cat)}
                    title="Edit Category"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    className="btn btn-icon btn-icon-danger"
                    onClick={() => setDeletingCategory(cat)}
                    title="Delete Category"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in">
            <div className="modal-header">
              <h3 className="modal-title">Create Category</h3>
              <button className="modal-close-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <CategoryForm
                onSubmit={handleAddSubmit}
                onCancel={() => setShowAddModal(false)}
                loading={formLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingCategory && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in">
            <div className="modal-header">
              <h3 className="modal-title">Edit Category</h3>
              <button className="modal-close-btn" onClick={() => setEditingCategory(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <CategoryForm
                category={editingCategory}
                onSubmit={handleEditSubmit}
                onCancel={() => setEditingCategory(null)}
                loading={formLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingCategory && (
        <div className="modal-overlay">
          <div className="modal-container animate-scale-in" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h3 className="modal-title" style={{ color: 'var(--danger)' }}>Delete Category</h3>
              <button className="modal-close-btn" onClick={() => setDeletingCategory(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Are you sure you want to delete the category <strong>"{deletingCategory.name}"</strong>?
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                Existing expenses mapped to this category will stay, but the category classification link might need adjustments.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeletingCategory(null)} disabled={formLoading}>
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
