import { useEffect, useState } from "react";
import { FaIdCard, FaCreditCard, FaLocationDot, FaUserShield } from "react-icons/fa6";
import LegalLayout from "../../components/LegalLayout.jsx";
import { systemService } from "../../services/api.js";
export default function Privacy() {
  const [doc, setDoc] = useState(null); const [lang, setLang] = useState("ar");
  useEffect(() => { systemService.legal("privacy").then((r) => setDoc(r.data)).catch(() => {}); }, []);
  if (!doc) return <div className="min-h-screen bg-[#fbf9f8] flex items-center justify-center" dir="rtl"><div className="animate-pulse text-charcoal-light">جارٍ التحميل...</div></div>;
  const badges = [{ icon: FaIdCard, label: "الهوية", c: "bg-[#2a4d69]/10 text-[#2a4d69]" }, { icon: FaCreditCard, label: "الدفع", c: "bg-[#2e7d32]/10 text-[#2e7d32]" }, { icon: FaLocationDot, label: "الموقع", c: "bg-[#c0573e]/10 text-[#c0573e]" }, { icon: FaUserShield, label: "التوثيق", c: "bg-pending/10 text-pending" }];
  return (<div><div className="bg-white border-b border-sand-dark" dir="rtl"><div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap gap-2 justify-center">{badges.map((b, i) => { const Icon = b.icon; return <span key={i} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${b.c}`}><Icon /> {b.label}</span>; })}</div></div><LegalLayout doc={doc} lang={lang} setLang={setLang} /></div>);
}
