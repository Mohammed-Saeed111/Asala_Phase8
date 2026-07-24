/**
 * cookieManager — تطبيق تفضيلات الكوكيز فعليًا (Phase 8 · النقطة 5)
 * يفعّل/يعطّل سكربتات التحليلات والتسويق حسب اختيار المستخدم.
 */
const KEY = "asala_cookie_consent";
export const getConsent = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
export const saveConsent = (prefs) => { localStorage.setItem(KEY, JSON.stringify({ ...prefs, at: Date.now() })); applyConsent(prefs); };
export const applyConsent = (prefs) => {
  if (!prefs) return;
  // التحليلات: نفعّل/نعطّل GA مثلاً عبر علم عام
  window.__ASALA_ANALYTICS__ = !!prefs.analytics;
  window["ga-disable-GA_MEASUREMENT_ID"] = !prefs.analytics;
  // التسويق: نزيل كوكيز التتبّع لو رُفض
  if (!prefs.marketing) {
    document.cookie.split(";").forEach((c) => { const n = c.split("=")[0].trim(); if (/_fbp|_gcl|_ttp|ads/i.test(n)) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`; });
  }
  window.dispatchEvent(new CustomEvent("cookie-consent-applied", { detail: prefs }));
};
// طبّق المحفوظ عند الإقلاع
export const initConsent = () => { const c = getConsent(); if (c) applyConsent(c); };
