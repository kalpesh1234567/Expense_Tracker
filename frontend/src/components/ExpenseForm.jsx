import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export const ExpenseForm = ({ expense, categories = [], onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    categoryId: '',
    date: new Date().toISOString().substring(0, 10),
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (expense) {
      setFormData({
        title: expense.title || '',
        amount: expense.amount || '',
        categoryId: expense.category?.id || '',
        date: expense.date || new Date().toISOString().substring(0, 10),
        notes: expense.notes || ''
      });
    } else {
      setFormData({
        title: '',
        amount: '',
        categoryId: categories.length > 0 ? categories[0].id : '',
        date: new Date().toISOString().substring(0, 10),
        notes: ''
      });
    }

    setErrors({});
  }, [expense, categories]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else {
      const amt = parseFloat(formData.amount);

      if (isNaN(amt) || amt <= 0) {
        newErrors.amount =
          'Amount must be a positive number greater than 0';
      }
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      title: formData.title,
      amount: parseFloat(formData.amount),
      categoryId: Number(formData.categoryId),
      date: formData.date,
      notes: formData.notes
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label" htmlFor="expense-title">
          Title *
        </label>

        <input
          id="expense-title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`form-input ${errors.title ? 'error' : ''}`}
          placeholder="e.g. Weekly Groceries"
          disabled={loading}
        />

        {errors.title && (
          <span className="error-message">
            {errors.title}
          </span>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px'
        }}
      >
        <div className="form-group">
          <label
            className="form-label"
            htmlFor="expense-amount"
          >
            Amount ($) *
          </label>

          <input
            id="expense-amount"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className={`form-input ${errors.amount ? 'error' : ''}`}
            placeholder="0.00"
            step="0.01"
            disabled={loading}
          />

          {errors.amount && (
            <span className="error-message">
              {errors.amount}
            </span>
          )}
        </div>

        <div className="form-group">
          <label
            className="form-label"
            htmlFor="expense-category"
          >
            Category *
          </label>

          <select
            id="expense-category"
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            className={`form-select ${errors.categoryId ? 'error' : ''}`}
            disabled={loading}
          >
            <option value="">
              Select Category
            </option>

            {categories.map((cat) => (
              <option
                key={cat.id}
                value={cat.id}
              >
                {cat.name}
              </option>
            ))}
          </select>

          {errors.categoryId && (
            <span className="error-message">
              {errors.categoryId}
            </span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label
          className="form-label"
          htmlFor="expense-date"
        >
          Date *
        </label>

        <input
          id="expense-date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`form-input ${errors.date ? 'error' : ''}`}
          disabled={loading}
        />

        {errors.date && (
          <span className="error-message">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-group">
        <label
          className="form-label"
          htmlFor="expense-notes"
        >
          Notes
        </label>

        <textarea
          id="expense-notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="form-textarea"
          placeholder="Add description or details..."
          rows={3}
          disabled={loading}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          marginTop: '24px'
        }}
      >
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
              <Loader2
                className="animate-spin"
                size={16}
              />
              Saving...
            </>
          ) : expense ? (
            'Update Expense'
          ) : (
            'Add Expense'
          )}
        </button>
      </div>
    </form>
  );
};