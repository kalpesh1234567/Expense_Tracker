import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export const IncomeForm = ({ income, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: new Date().toISOString().substring(0, 10),
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (income) {
      setFormData({
        title: income.title || '',
        amount: income.amount || '',
        date: income.date || new Date().toISOString().substring(0, 10),
        notes: income.notes || ''
      });
    } else {
      setFormData({
        title: '',
        amount: '',
        date: new Date().toISOString().substring(0, 10),
        notes: ''
      });
    }
    setErrors({});
  }, [income]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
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
        newErrors.amount = 'Amount must be a positive number greater than 0';
      }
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
      ...formData,
      amount: parseFloat(formData.amount)
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label" htmlFor="income-title">Income Title *</label>
        <input
          id="income-title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`form-input ${errors.title ? 'error' : ''}`}
          placeholder="e.g. Monthly Salary or Freelance Bonus"
          disabled={loading}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="income-amount">Amount ($) *</label>
        <input
          id="income-amount"
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className={`form-input ${errors.amount ? 'error' : ''}`}
          placeholder="0.00"
          step="0.01"
          disabled={loading}
        />
        {errors.amount && <span className="error-message">{errors.amount}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="income-date">Date *</label>
        <input
          id="income-date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`form-input ${errors.date ? 'error' : ''}`}
          disabled={loading}
        />
        {errors.date && <span className="error-message">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="income-notes">Notes</label>
        <textarea
          id="income-notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="form-textarea"
          placeholder="Add description or details..."
          rows={3}
          disabled={loading}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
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
          ) : income ? 'Update Income' : 'Add Income'}
        </button>
      </div>
    </form>
  );
};
