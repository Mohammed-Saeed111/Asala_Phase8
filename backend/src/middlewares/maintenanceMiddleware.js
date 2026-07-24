import SystemStatus from "../models/SystemStatus.js";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
let cached = { value: null, at: 0 };
/**
 * maintenanceGate — يحجب الـ API أثناء الصيانة (Phase 8 · النقطة 3)
 * يسمح بمسارات /system و /auth، ويسمح للأدمن بالمرور. كاش 30ث.
 */
export const maintenanceGate = async (req, res, next) => {
  try {
    const p = req.originalUrl;
    if (p.startsWith("/api/system") || p.startsWith("/api/auth")) return next();
    if (Date.now() - cached.at > 30000) { cached = { value: await SystemStatus.findOne({ key: "global" }), at: Date.now() }; }
    const s = cached.value;
    if (s?.maintenanceMode) {
      let isAdmin = false;
      if (req.headers.authorization?.startsWith("Bearer")) { try { const d = jwt.verify(req.headers.authorization.split(" ")[1], process.env.JWT_SECRET || "dev_secret"); const u = await User.findById(d.id); isAdmin = u?.role === "admin"; } catch (_) {} }
      if (!isAdmin) return res.status(503).json({ maintenance: true, message: s.maintenanceMessage, estimatedReturn: s.estimatedReturn });
    }
    next();
  } catch { next(); }
};
export const clearMaintenanceCache = () => { cached = { value: null, at: 0 }; };
