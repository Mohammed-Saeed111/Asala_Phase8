import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
export default function LegalLayout({ doc, lang, setLang }) {
  const sections = [...(doc.sections || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  const [active, setActive] = useState(sections[0]?.anchor);
  const isEn = lang === "en";
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach((s) => { const el = document.getElementById(s.anchor); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [doc, lang]);
  const jump = (a) => document.getElementById(a)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const H = (s) => (isEn && s.headingEn) ? s.headingEn : s.heading;
  const B = (s) => (isEn && s.bodyEn) ? s.bodyEn : s.body;
  return (
    <div className="min-h-screen bg-[#fbf9f8]" dir={isEn ? "ltr" : "rtl"}>
      <header className="bg-white border-b border-sand-dark sticky top-0 z-20"><div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between"><Link to="/" className="inline-flex items-center gap-2"><div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c0573e] to-[#9A4A2E] flex items-center justify-center text-white font-extrabold">أ</div><span className="font-extrabold text-charcoal">أصالة هب</span></Link><div className="flex items-center gap-3"><button onClick={() => setLang(isEn ? "ar" : "en")} className="rounded-full border border-sand-dark px-3 py-1.5 text-sm font-bold text-charcoal hover:bg-sand">{isEn ? "ع" : "EN"}</button><Link to="/shop" className="text-sm text-[#c0573e] font-semibold hover:underline">{isEn ? "Back to Shop" : "العودة للسوق"}</Link></div></div></header>
      <div className="max-w-5xl mx-auto px-4 py-8 grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="hidden lg:block"><div className="sticky top-24"><p className="font-extrabold text-charcoal mb-3">{isEn ? "Contents" : "المحتويات"}</p><nav className={`space-y-1 ${isEn ? "border-l-2 pl-3" : "border-r-2 pr-3"} border-sand`}>{sections.map((s) => <button key={s.anchor} onClick={() => jump(s.anchor)} className={`block w-full ${isEn ? "text-left" : "text-right"} text-sm py-1.5 transition ${active === s.anchor ? "text-[#c0573e] font-bold" : "text-charcoal-light hover:text-charcoal"}`}>{H(s)}</button>)}</nav></div></aside>
        <main><div className="mb-6 pb-6 border-b border-sand"><h1 className="text-3xl font-extrabold text-[#2a4d69]">{isEn && doc.titleEn ? doc.titleEn : doc.title}</h1><p className="text-sm text-charcoal-light mt-2">{isEn ? "Version" : "الإصدار"} {doc.version} · {doc.effectiveDate ? new Date(doc.effectiveDate).toLocaleDateString(isEn ? "en-GB" : "ar-EG", { day: "numeric", month: "long", year: "numeric" }) : "—"}</p></div><article className="space-y-8">{sections.map((s, i) => <section key={s.anchor} id={s.anchor} className="scroll-mt-24"><h2 className="text-xl font-bold text-[#2a4d69] mb-2">{i + 1}. {H(s)}</h2><p className="text-charcoal leading-relaxed whitespace-pre-line">{B(s)}</p></section>)}</article></main>
      </div>
    </div>
  );
}
