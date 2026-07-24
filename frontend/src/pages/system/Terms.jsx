import { useEffect, useState } from "react";
import LegalLayout from "../../components/LegalLayout.jsx";
import { systemService } from "../../services/api.js";
export default function Terms() {
  const [doc, setDoc] = useState(null); const [lang, setLang] = useState("ar");
  useEffect(() => { systemService.legal("terms").then((r) => setDoc(r.data)).catch(() => {}); }, []);
  if (!doc) return <div className="min-h-screen bg-[#fbf9f8] flex items-center justify-center" dir="rtl"><div className="animate-pulse text-charcoal-light">جارٍ التحميل...</div></div>;
  return <LegalLayout doc={doc} lang={lang} setLang={setLang} />;
}
