const BASE_URL = "http://localhost:8080/api/dashboard";

export const reportService = {

  // GET Dashboard Summary
  getSummary: async () => {
    const response = await fetch(`${BASE_URL}/summary`);

    if (!response.ok) {
      throw new Error("Failed to load dashboard summary");
    }

    return await response.json();
  },


  // GET Category Breakdown
  getCategoryBreakdown: async () => {
    const response = await fetch(`${BASE_URL}/category-breakdown`);

    if (!response.ok) {
      throw new Error("Failed to load category breakdown");
    }

    return await response.json();
  },


  // GET Monthly Trends
  getMonthlyTrends: async () => {
    const response = await fetch(`${BASE_URL}/monthly-trends`);

    if (!response.ok) {
      throw new Error("Failed to load monthly trends");
    }

    const data = await response.json();

    const months = [
      "Jan", "Feb", "Mar",
      "Apr", "May", "Jun",
      "Jul", "Aug", "Sep",
      "Oct", "Nov", "Dec"
    ];

    return data.map(item => ({
      ...item,
      label: months[item.month - 1]
    }));
  },

  downloadPdfReport: async () => {
  const response = await fetch(
    "http://localhost:8080/api/reports/pdf"
  );

  if (!response.ok) {
    throw new Error("Failed to download PDF report");
  }

  const blob = await response.blob();

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "Expense-Tracker-Report.pdf";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  window.URL.revokeObjectURL(url);
}
};