// ========================================================
// frontend/src/App.jsx — الاستيرادات + المسارات
// ========================================================
import NotFound from "./pages/system/NotFound.jsx";
import GenericError from "./pages/system/GenericError.jsx";
import Terms from "./pages/system/Terms.jsx";
import Privacy from "./pages/system/Privacy.jsx";
import Contact from "./pages/system/Contact.jsx";
import Maintenance from "./pages/system/Maintenance.jsx";
import SystemAdmin from "./pages/system/SystemAdmin.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";

// داخل <Routes>:
<Route path="/terms" element={<Terms />} />
<Route path="/privacy" element={<Privacy />} />
<Route path="/contact" element={<Contact />} />
<Route path="/support" element={<Contact />} />
<Route path="/maintenance" element={<Maintenance />} />
<Route path="/error" element={<GenericError />} />
<Route path="/gov/system" element={<RequireAdmin><SystemAdmin /></RequireAdmin>} />
// مهم: 404 آخر مسار (catch-all):
<Route path="*" element={<NotFound />} />

// ========================================================
// frontend/src/main.jsx — لفّ التطبيق + التفعيل التلقائي
// ========================================================
// import ErrorBoundary from "./components/ErrorBoundary.jsx";
// import MaintenanceGate from "./components/MaintenanceGate.jsx";
// import CookieConsent from "./components/CookieConsent.jsx";
// import { attachSystemInterceptor } from "./services/api.js";  // النقطة 4
// import { initConsent } from "./components/cookieManager.js";  // النقطة 5
//
// initConsent(); // طبّق تفضيلات الكوكيز المحفوظة عند الإقلاع
//
// function Root() {
//   const navigate = useNavigate();
//   useEffect(() => { attachSystemInterceptor(navigate); }, [navigate]); // ربط أخطاء API
//   return (<MaintenanceGate><App /><CookieConsent /></MaintenanceGate>);
// }
//
// <BrowserRouter><ErrorBoundary><AuthProvider><Root /></AuthProvider></ErrorBoundary></BrowserRouter>
//
// روابط الفوتر: <Link to="/terms">الشروط</Link> · <Link to="/privacy">الخصوصية</Link> · <Link to="/contact">الدعم</Link>
