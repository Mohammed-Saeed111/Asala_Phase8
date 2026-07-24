import { useNavigate } from "react-router-dom";
import { FaHouse, FaMagnifyingGlass } from "react-icons/fa6";
import SystemLayout from "../../components/SystemLayout.jsx";
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <SystemLayout>
      <div className="text-8xl mb-2 select-none" aria-hidden>🏺💔</div>
      <h1 className="text-7xl font-extrabold text-[#c0573e]">404</h1>
      <h2 className="text-xl font-bold text-charcoal mt-3">ضللنا الطريق في متاهات التراث</h2>
      <p className="text-charcoal-light mt-2">يبدو أن هذه الصفحة قد كُسرت مثل إناء فخّاري قديم، أو لم تكن موجودة أصلًا.</p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"><button onClick={() => navigate("/shop")} className="btn-primary"><FaHouse /> العودة للسوق</button><button onClick={() => navigate("/shop/search")} className="btn-ghost border border-sand-dark"><FaMagnifyingGlass /> ابحث عن منتج</button></div>
    </SystemLayout>
  );
}
