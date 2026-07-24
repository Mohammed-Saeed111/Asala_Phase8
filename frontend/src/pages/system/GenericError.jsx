import { useNavigate } from "react-router-dom";
import { FaArrowRotateRight, FaHouse, FaWifi } from "react-icons/fa6";
import SystemLayout from "../../components/SystemLayout.jsx";
export default function GenericError({ onRetry, offline = false, message }) {
  const navigate = useNavigate();
  const retry = () => (onRetry ? onRetry() : window.location.reload());
  return (
    <SystemLayout>
      <div className="text-7xl mb-2 select-none" aria-hidden>{offline ? "📡" : "⚙️"}</div>
      <h1 className="text-2xl font-extrabold text-charcoal">{offline ? "انقطع الاتصال" : "حدث خطأ غير متوقع"}</h1>
      <p className="text-charcoal-light mt-2">{message || (offline ? "تحقّق من اتصالك بالإنترنت ثم حاول مرة أخرى — بياناتك آمنة معنا." : "واجهنا عطلًا تقنيًا بسيطًا. لا تقلق، لم يحدث شيء لطلباتك أو بياناتك.")}</p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"><button onClick={retry} className="btn-primary"><FaArrowRotateRight /> إعادة المحاولة</button><button onClick={() => navigate("/")} className="btn-ghost border border-sand-dark"><FaHouse /> الرئيسية</button></div>
      <p className="text-xs text-charcoal-light mt-6 inline-flex items-center gap-1"><FaWifi /> إذا استمرت المشكلة، تواصل مع الدعم الفني.</p>
    </SystemLayout>
  );
}
