import { useState, useEffect } from "react";
import { FaCookieBite, FaGear, FaXmark } from "react-icons/fa6";
import { getConsent, saveConsent } from "./cookieManager.js";
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [prefs, setPrefs] = useState({ necessary: true, analytics: true, marketing: false });
  useEffect(() => { if (!getConsent()) { const t = setTimeout(() => setVisible(true), 800); return () => clearTimeout(t); } }, []);
  const save = (all = false) => { const v = all ? { necessary: true, analytics: true, marketing: true } : prefs; saveConsent(v); setVisible(false); setShowSettings(false); };
  if (!visible) return null;
  return (
    <>
      <div className="fixed bottom-0 inset-x-0 z-[60] p-3 sm:p-4" style={{ animation: "asala-slideup 0.4s ease-out" }} dir="rtl">
        <div className="max-w-4xl mx-auto rounded-xl2 bg-white border border-sand-dark shadow-soft p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#c0573e]/10 text-[#c0573e] flex items-center justify-center text-xl shrink-0"><FaCookieBite /></div>
          <div className="flex-1 text-center sm:text-right"><p className="font-bold text-charcoal text-sm">نحترم خصوصيتك 🍪</p><p className="text-xs text-charcoal-light mt-0.5">نستخدم ملفات تعريف الارتباط لتحسين تجربتك. اطّلع على <a href="/privacy" className="text-[#c0573e] font-semibold hover:underline">سياسة الخصوصية</a>.</p></div>
          <div className="flex items-center gap-2 shrink-0"><button onClick={() => setShowSettings(true)} className="btn-ghost border border-sand-dark !py-2 !px-3 text-sm"><FaGear /> الإعدادات</button><button onClick={() => save(true)} className="btn-primary !py-2 !px-5 text-sm">قبول الكل</button></div>
        </div>
      </div>
      {showSettings && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" dir="rtl"><div className="absolute inset-0 bg-black/40" onClick={() => setShowSettings(false)} /><div className="relative bg-white rounded-xl2 shadow-soft max-w-md w-full p-5"><div className="flex items-center justify-between mb-4"><h3 className="font-extrabold text-charcoal">إعدادات الكوكيز</h3><button onClick={() => setShowSettings(false)} className="w-8 h-8 rounded-full bg-sand flex items-center justify-center"><FaXmark /></button></div><div className="space-y-3">{[{key:"necessary",label:"ضرورية",desc:"أساسية لعمل الموقع.",locked:true},{key:"analytics",label:"تحليلية",desc:"لفهم استخدامك وتحسين الخدمة."},{key:"marketing",label:"تسويقية",desc:"لعرض عروض مناسبة لك."}].map((c) => <div key={c.key} className="flex items-center gap-3 rounded-xl bg-sand p-3"><div className="flex-1"><p className="font-semibold text-charcoal text-sm">{c.label}</p><p className="text-xs text-charcoal-light">{c.desc}</p></div><button disabled={c.locked} onClick={() => setPrefs((p) => ({ ...p, [c.key]: !p[c.key] }))} className={`w-11 h-6 rounded-full relative transition ${(c.locked||prefs[c.key])?"bg-[#c0573e]":"bg-sand-dark"} ${c.locked?"opacity-60":""}`}><span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${(c.locked||prefs[c.key])?"left-0.5":"right-0.5"}`} /></button></div>)}</div><button onClick={() => save(false)} className="btn-primary w-full mt-5">حفظ التفضيلات</button></div></div>
      )}
      <style>{`@keyframes asala-slideup { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>
    </>
  );
}
