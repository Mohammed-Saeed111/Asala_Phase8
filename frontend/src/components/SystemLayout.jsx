import { Link } from "react-router-dom";
import HeritagePattern from "./HeritagePattern.jsx";
export default function SystemLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-[#fbf9f8] flex flex-col items-center justify-center px-6 py-10 text-center overflow-hidden" dir="rtl">
      <HeritagePattern />
      <div className="relative z-10 w-full max-w-lg">
        <Link to="/" className="inline-flex items-center gap-2 mb-8 select-none"><div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#c0573e] to-[#9A4A2E] flex items-center justify-center text-white font-extrabold shadow-md">أ</div><div className="text-right leading-tight"><span className="block font-extrabold text-charcoal text-lg">أصالة هب</span><span className="block text-[10px] tracking-wider text-charcoal-light">ASALA HUB</span></div></Link>
        {children}
      </div>
    </div>
  );
}
