import { useEffect, useState } from "react";
import { systemService } from "../services/api.js";
import Maintenance from "../pages/system/Maintenance.jsx";
import GenericError from "../pages/system/GenericError.jsx";
import { useAuth } from "../context/AuthContext.jsx";
export default function MaintenanceGate({ children }) {
  const { user } = useAuth();
  const [status, setStatus] = useState(null);
  const [checked, setChecked] = useState(false);
  const [apiError, setApiError] = useState(null); // النقطة 4

  useEffect(() => {
    let alive = true;
    const check = () => systemService.status().then((r) => { if (alive) setStatus(r.data); }).catch(() => {}).finally(() => { if (alive) setChecked(true); });
    check(); const t = setInterval(check, 60000);
    // النقطة 4: التقاط أخطاء الـ API العامة
    const onServer = (e) => setApiError({ offline: false, message: e.detail?.message });
    const onOffline = () => setApiError({ offline: true });
    window.addEventListener("api-server-error", onServer);
    window.addEventListener("api-offline", onOffline);
    return () => { alive = false; clearInterval(t); window.removeEventListener("api-server-error", onServer); window.removeEventListener("api-offline", onOffline); };
  }, []);

  if (apiError) return <GenericError offline={apiError.offline} message={apiError.message} onRetry={() => { setApiError(null); window.location.reload(); }} />;
  if (!checked) return children;
  if (status?.maintenanceMode && user?.role !== "admin") return <Maintenance />;
  return (
    <>
      {status?.banner?.active && status.banner.text && <div className={`text-center text-sm py-2 px-4 ${status.banner.level === "warning" ? "bg-[#b3261e] text-white" : "bg-[#2a4d69] text-white"}`} dir="rtl">{status.banner.text}</div>}
      {children}
    </>
  );
}
