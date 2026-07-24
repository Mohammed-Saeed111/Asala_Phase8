import SystemStatus from "../models/SystemStatus.js";
import { clearMaintenanceCache } from "../middlewares/maintenanceMiddleware.js";
import { sendBulk } from "../utils/mailer.js";
const getOrCreate = async () => { let s = await SystemStatus.findOne({ key: "global" }); if (!s) s = await SystemStatus.create({ key: "global" }); return s; };

export const getStatus = async (req, res, next) => {
  try { const s = await getOrCreate(); res.json({ maintenanceMode: s.maintenanceMode, maintenanceMessage: s.maintenanceMessage, estimatedReturn: s.estimatedReturn, banner: s.banner }); } catch (e) { next(e); }
};
export const updateMaintenance = async (req, res, next) => {
  try {
    const { maintenanceMode, maintenanceMessage, estimatedReturn, banner } = req.body;
    const s = await getOrCreate();
    const wasOn = s.maintenanceMode;
    if (maintenanceMode !== undefined) s.maintenanceMode = maintenanceMode;
    if (maintenanceMessage !== undefined) s.maintenanceMessage = maintenanceMessage;
    if (estimatedReturn !== undefined) s.estimatedReturn = estimatedReturn;
    if (banner !== undefined) s.banner = banner;
    await s.save(); clearMaintenanceCache();
    // النقطة 2: إشعار المشتركين فور العودة من الصيانة
    if (wasOn && maintenanceMode === false && s.maintenanceSubscribers.length) {
      const emails = s.maintenanceSubscribers.map((x) => x.email);
      sendBulk(emails, { subject: "عُدنا! 🌟 أصالة هب متاحة الآن", html: `<div dir="rtl"><h2>عُدنا من جديد ✨</h2><p>انتهينا من التحديثات، تفضّل بزيارتنا الآن على أصالة هب.</p></div>` });
      s.maintenanceSubscribers = []; await s.save();
    }
    res.json({ message: "تم تحديث حالة النظام", status: { maintenanceMode: s.maintenanceMode, maintenanceMessage: s.maintenanceMessage, estimatedReturn: s.estimatedReturn, banner: s.banner } });
  } catch (e) { next(e); }
};
export const subscribeMaintenance = async (req, res, next) => {
  try {
    const { email } = req.body; if (!email) { res.status(400); throw new Error("البريد مطلوب"); }
    const s = await getOrCreate();
    if (!s.maintenanceSubscribers.some((x) => x.email === email)) s.maintenanceSubscribers.push({ email });
    await s.save();
    res.json({ message: "سننبّهك فور عودتنا 🌟" });
  } catch (e) { next(e); }
};
