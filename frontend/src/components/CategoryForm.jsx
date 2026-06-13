import React, { useState, useEffect } from 'react';
import { Loader2, FolderOpen, HeartPulse, GraduationCap, Utensils, Car, ShoppingBag, CreditCard, Tv, Home, Dumbbell, Sparkles } from 'lucide-react';

const PRESET_COLORS = [
  '#f43f5e', // Rose/Food
  '#0ea5e9', // Sky/Travel
  '#a855f7', // Purple/Shopping
  '#f59e0b', // Amber/Bills
  '#ec4899', // Pink/Entertainment
  '#10b981', // Emerald/Health
  '#6366f1', // Indigo/Education
  '#14b8a6', // Teal
  '#f97316', // Orange
  '#64748b'  // Slate
];

const PRESET_ICONS = [
  { name: 'Utensils', label: 'Food' },
  { name: 'Car', label: 'Travel' },
  { name: 'ShoppingBag', label: 'Shopping' },
  { name: 'CreditCard', label: 'Bills' },
  { name: 'Tv', label: 'Entertainment' },
  { name: 'HeartPulse', label: 'Health' },
  { name: 'GraduationCap', label: 'Education' },
  { name: 'Home', label: 'Rent/Home' },
  { name: 'Dumbbell', label: 'Gym/Sport' },
  { name: 'Sparkles', label: 'Other' }
];

export const CategoryForm = ({ category, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    color: PRESET_COLORS[0],
    icon: PRESET_ICONS[0].name
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || '',
        color: category.color || PRESET_COLORS[0],
        icon: category.icon || PRESET_ICONS[0].name
      });
    } else {
      setFormData({
        name: '',
        color: PRESET_COLORS[0],
        icon: PRESET_ICONS[0].name
      });
    }
    setErrors({});
  }, [category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const selectColor = (color) => {
    setFormData(prev => ({ ...prev, color }));
  };

  const selectIcon = (iconName) => {
    setFormData(prev => ({ ...prev, icon: iconName }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Category name must be at least 2 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label" htmlFor="cat-name">Category Name *</label>
        <input
          id="cat-name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-input ${errors.name ? 'error' : ''}`}
          placeholder="e.g. Groceries, Subscriptions"
          disabled={loading}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label className="form-label">Theme Color *</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => selectColor(color)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: color,
                border: formData.color === color ? '3px solid var(--text-primary)' : '2px solid transparent',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                boxShadow: formData.color === color ? '0 0 6px rgba(0,0,0,0.15)' : 'none'
              }}
              title={color}
              disabled={loading}
            />
          ))}
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label className="form-label">Category Icon *</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginTop: '6px' }}>
          {PRESET_ICONS.map((iconItem) => {
            // Pick dummy container style or active style
            const isActive = formData.icon === iconItem.name;
            return (
              <button
                key={iconItem.name}
                type="button"
                onClick={() => selectIcon(iconItem.name)}
                style={{
                  padding: '8px',
                  borderRadius: 'var(--radius-md)',
                  border: isActive ? `2px solid ${formData.color}` : '1px solid var(--border-color)',
                  backgroundColor: isActive ? `${formData.color}15` : 'transparent',
                  color: isActive ? formData.color : 'var(--text-secondary)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '9px',
                  fontWeight: '500',
                  transition: 'all var(--transition-fast)'
                }}
                disabled={loading}
              >
                {/* Dynamically render some standard representations or placeholders */}
                <FolderOpen size={16} />
                <span>{iconItem.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '28px' }}>
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Saving...
            </>
          ) : category ? 'Update Category' : 'Create Category'}
        </button>
      </div>
    </form>
  );
};
