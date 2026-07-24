import { useState, useEffect } from "react";
import { FaWrench, FaBell, FaClock, FaCircleCheck } from "react-icons/fa6";
import SystemLayout from "../../components/SystemLayout.jsx";
import { systemService } from "../../services/api.js";
export default function Maintenance() {
  const [status, setStatus] = useState(null); const [email, setEmail] = useState(""); const [subscribed, setSubscribed] = useState(false); const [remaining, setRemaining] = useState(null);
  useEffect(() => { systemService.status().then((r) => setStatus(r.data)).catch(() => {}); }, []);
  useEffect(() => {
    if (!status?.estimatedReturn) return;
    const target = new Date(status.estimatedReturn).getTime();
    const tick = () => { const ms = Math.max(0, target - Date.now()); setRemaining({ h: Math.floor(ms/36e5), m: Math.floor((ms%36e5)/6e4), s: Math.floor((ms%6e4)/1000), done: ms <= 0 }); };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, [status]);
  const subscribe = async () => { if (!email.trim()) return; try { await systemService.subscribeMaintenance(email); setSubscribed(true); } catch (_) {} };
  const pad = (n) => String(n).padStart(2, "0");
  return (
    <SystemLayout>
      <div className="w-16 h-16 rounded-2xl bg-[#c0573e]/10 text-[#c0573e] flex items-center justify-center text-3xl mx-auto mb-4 animate-pulse"><FaWrench /></div>
      <h1 className="text-2xl font-extrabold text-charcoal">نصقل الحرفة من أجلك ✨</h1>
      <p className="text-charcoal-light mt-2">{status?.maintenanceMessage || "نُجري تحديثات لتحسين تجربتك. سنعود قريبًا بإذن الله."}</p>
      {remaining && !remaining.done && <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2a4d69]/5 border border-[#2a4d69]/20 px-4 py-3 text-[#2a4d69]"><FaClock /><span className="font-bold">الوقت المتوقّع:</span><span className="font-mono tabular-nums text-lg">{pad(remaining.h)}:{pad(remaining.m)}:{pad(remaining.s)}</span></div>}
      <div className="mt-8 max-w-sm mx-auto">{subscribed ? <div className="rounded-xl bg-[#2e7d32]/10 border border-[#2e7d32]/30 text-[#2e7d32] px-4 py-3 flex items-center justify-center gap-2"><FaCircleCheck /> سننبّهك فور عودتنا 🌟</div> : <><p className="text-sm text-charcoal-light mb-2 flex items-center justify-center gap-1"><FaBell /> نبّهني عند العودة</p><div className="flex gap-2"><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="بريدك الإلكتروني" className="field-input !py-2.5 flex-1" /><button onClick={subscribe} className="btn-primary !py-2.5">اشترك</button></div></>}</div>
    </SystemLayout>
  );
}
