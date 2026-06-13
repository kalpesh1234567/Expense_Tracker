const BASE_URL = "http://localhost:8080/api/expenses";

export const expenseService = {

  // GET /api/expenses
  getExpenses: async () => {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch expenses");
    }

    return await response.json();
  },

  // GET /api/expenses/{id}
  getExpenseById: async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`);

    if (!response.ok) {
      throw new Error("Expense not found");
    }

    return await response.json();
  },

  // POST /api/expenses
  createExpense: async (expenseData) => {

    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: expenseData.title,
        amount: expenseData.amount,
        categoryId: Number(expenseData.categoryId),
        date: expenseData.date,
        notes: expenseData.notes
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || "Failed to create expense");
    }

    return await response.json();
  },

  // PUT /api/expenses/{id}
  updateExpense: async (id, expenseData) => {

    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: expenseData.title,
        amount: expenseData.amount,
        categoryId: Number(expenseData.categoryId),
        date: expenseData.date,
        notes: expenseData.notes
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || "Failed to update expense");
    }

    return await response.json();
  },

  // DELETE /api/expenses/{id}
  deleteExpense: async (id) => {

    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete expense");
    }

    return true;
  }
};