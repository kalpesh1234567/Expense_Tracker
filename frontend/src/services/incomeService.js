const BASE_URL = "http://localhost:8080/api/income";

export const incomeService = {

  // GET /api/income
  getIncomes: async () => {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch incomes");
    }

    return await response.json();
  },

  // POST /api/income
  createIncome: async (incomeData) => {

    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(incomeData)
    });

    if (!response.ok) {
      throw new Error("Failed to create income");
    }

    return await response.json();
  },

  // PUT /api/income/{id}
  updateIncome: async (id, incomeData) => {

    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(incomeData)
    });

    if (!response.ok) {
      throw new Error("Failed to update income");
    }

    return await response.json();
  },

  // DELETE /api/income/{id}
  deleteIncome: async (id) => {

    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete income");
    }

    return true;
  }
};