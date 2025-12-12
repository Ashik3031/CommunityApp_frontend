// src/services/dashboardService.ts
import API from "./api";

export const fetchDashboard = async () => {
  const res = await API.get("/dashboard/stats");
  return res.data; // e.g. { tasksToday: 5, eventsUpcoming: 3, notices: 2 }
};
