// ========================================================
// أضف داخل frontend/src/services/api.js (قبل export default)
// ========================================================
export const systemService = {
  status: () => api.get("/system/status"),
  updateMaintenance: (data) => api.put("/system/maintenance", data),
  subscribeMaintenance: (email) => api.post("/system/maintenance/subscribe", { email }),
  legal: (key) => api.get(`/system/legal/${key}`),
  updateLegal: (key, data) => api.put(`/system/legal/${key}`, data),
  createTicket: (data) => api.post("/system/support/tickets", data),
  myTickets: () => api.get("/system/support/my-tickets"),
  listTickets: (params) => api.get("/system/support/tickets", { params }),
  replyTicket: (id, data) => api.put(`/system/support/tickets/${id}`, data),
};

// ========================================================
// النقطة 4: interceptor يوجّه أخطاء الـ API لصفحة الخطأ/الصيانة
// أضف بعد إنشاء api مباشرة:
// ========================================================
export const attachSystemInterceptor = (navigate) => {
  api.interceptors.response.use(
    (res) => res,
    (err) => {
      const status = err.response?.status;
      if (err.response?.data?.maintenance || status === 503) { if (location.pathname !== "/maintenance") location.assign("/maintenance"); }
      else if (status >= 500) { window.dispatchEvent(new CustomEvent("api-server-error", { detail: err.response?.data })); }
      else if (!err.response) { window.dispatchEvent(new CustomEvent("api-offline")); }
      return Promise.reject(err);
    }
  );
};
