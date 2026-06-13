// Category API Service (Mock/Placeholder Layer)
// Endpoints simulated:
// GET /api/categories
// POST /api/categories
// PUT /api/categories/{id}
// DELETE /api/categories/{id}

const DEFAULT_CATEGORIES = [
  { id: '1', name: 'Food', color: '#f43f5e', icon: 'Utensils' },
  { id: '2', name: 'Travel', color: '#0ea5e9', icon: 'Car' },
  { id: '3', name: 'Shopping', color: '#a855f7', icon: 'ShoppingBag' },
  { id: '4', name: 'Bills', color: '#f59e0b', icon: 'CreditCard' },
  { id: '5', name: 'Entertainment', color: '#ec4899', icon: 'Tv' },
  { id: '6', name: 'Health', color: '#10b981', icon: 'HeartPulse' },
  { id: '7', name: 'Education', color: '#6366f1', icon: 'GraduationCap' }
];

const LATENCY = 600; // Simulated network delay in ms

const getStoredCategories = () => {
  const data = localStorage.getItem('apex_categories');
  if (!data) {
    localStorage.setItem('apex_categories', JSON.stringify(DEFAULT_CATEGORIES));
    return DEFAULT_CATEGORIES;
  }
  return JSON.parse(data);
};

const setStoredCategories = (categories) => {
  localStorage.setItem('apex_categories', JSON.stringify(categories));
};

export const categoryService = {
  // GET /api/categories
  getCategories: async () => {
    const response = await fetch(
      "http://localhost:8080/api/categories"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    return await response.json();
  },

  // POST /api/categories
  createCategory: async (category) => {

    const response = await fetch(
      "http://localhost:8080/api/categories",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: category.name,
          color: category.color,
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to create category");
    }

    return await response.json();
  },

  // PUT /api/categories/{id}
  updateCategory: async (id, categoryData) => {

    const response = await fetch(
      `http://localhost:8080/api/categories/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: categoryData.name,
          color: categoryData.color,
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update category");
    }

    return await response.json();
  },

  // DELETE /api/categories/{id}
  deleteCategory: async (id) => {

    const response = await fetch(
      `http://localhost:8080/api/categories/${id}`,
      {
        method: "DELETE"
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete category");
    }

    return true;
  },
};
