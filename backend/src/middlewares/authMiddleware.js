import jwt from "jsonwebtoken";
import User from "../models/User.js";
export const protect = async (req, res, next) => {
  if (req.headers.authorization?.startsWith("Bearer")) {
    try { const d = jwt.verify(req.headers.authorization.split(" ")[1], process.env.JWT_SECRET || "dev_secret"); req.user = await User.findById(d.id); if (!req.user) return res.status(401).json({ message: "المستخدم غير موجود" }); return next(); }
    catch { return res.status(401).json({ message: "التوكن غير صالح" }); }
  }
  return res.status(401).json({ message: "غير مصرح" });
};
export const optionalAuth = async (req, res, next) => {
  if (req.headers.authorization?.startsWith("Bearer")) { try { const d = jwt.verify(req.headers.authorization.split(" ")[1], process.env.JWT_SECRET || "dev_secret"); req.user = await User.findById(d.id); } catch (_) {} }
  next();
};
