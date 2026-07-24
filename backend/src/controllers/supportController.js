import SupportTicket from "../models/SupportTicket.js";
import { sendEmail } from "../utils/mailer.js";
export const createTicket = async (req, res, next) => {
  try {
    const { name, email, phone, category, subject, message } = req.body;
    if (!name || !email || !subject || !message) { res.status(400); throw new Error("أكمل الحقول المطلوبة"); }
    const t = await SupportTicket.create({ user: req.user?._id, name, email, phone, category, subject, message });
    // النقطة 2: بريد تأكيد فعلي للمستخدم
    sendEmail({ to: email, subject: `تم استلام طلبك — ${t.ticketNumber}`, html: `<div dir="rtl"><h2>شكرًا ${name} 🌟</h2><p>استلمنا طلبك وسنردّ خلال 24 ساعة.</p><p>رقم التذكرة: <b>${t.ticketNumber}</b></p><p>الموضوع: ${subject}</p></div>` });
    res.status(201).json({ message: "تم استلام طلبك، سنردّ عليك قريبًا", ticketNumber: t.ticketNumber });
  } catch (e) { next(e); }
};
export const myTickets = async (req, res, next) => { try { res.json({ tickets: await SupportTicket.find({ user: req.user._id }).sort({ createdAt: -1 }) }); } catch (e) { next(e); } };
export const listTickets = async (req, res, next) => {
  try { const f = {}; if (req.query.status) f.status = req.query.status; if (req.query.category) f.category = req.query.category; res.json({ tickets: await SupportTicket.find(f).sort({ createdAt: -1 }) }); } catch (e) { next(e); }
};
export const replyTicket = async (req, res, next) => {
  try {
    const { message, status } = req.body;
    const t = await SupportTicket.findById(req.params.id); if (!t) { res.status(404); throw new Error("التذكرة غير موجودة"); }
    if (message) { t.replies.push({ by: "support", name: req.user.fullName, message }); sendEmail({ to: t.email, subject: `رد على تذكرتك ${t.ticketNumber}`, html: `<div dir="rtl"><p>${message}</p></div>` }); }
    if (status) t.status = status;
    await t.save(); res.json({ message: "تم التحديث", ticket: t });
  } catch (e) { next(e); }
};
