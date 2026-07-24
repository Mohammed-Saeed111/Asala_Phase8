import LegalContent from "../models/LegalContent.js";
export const getLegal = async (req, res, next) => {
  try { const { key } = req.params; let doc = await LegalContent.findOne({ key }); if (!doc) doc = await LegalContent.create(defaultLegal(key)); res.json(doc); } catch (e) { next(e); }
};
export const updateLegal = async (req, res, next) => {
  try {
    const { key } = req.params; const { title, titleEn, version, effectiveDate, sections } = req.body;
    let doc = await LegalContent.findOne({ key }); if (!doc) doc = new LegalContent({ key });
    if (title) doc.title = title; if (titleEn !== undefined) doc.titleEn = titleEn; if (version) doc.version = version; if (effectiveDate) doc.effectiveDate = effectiveDate; if (sections) doc.sections = sections;
    await doc.save(); res.json({ message: "تم حفظ المحتوى القانوني", doc });
  } catch (e) { next(e); }
};
function defaultLegal(key) {
  if (key === "privacy") return { key: "privacy", title: "سياسة الخصوصية", titleEn: "Privacy Policy", version: "1.0", sections: [
    { anchor: "intro", heading: "مقدمة", headingEn: "Introduction", body: "تحترم «أصالة هب» خصوصيتك وتلتزم بحماية بياناتك وفق القوانين المصرية.", bodyEn: "Asala Hub respects your privacy and protects your data under Egyptian law.", order: 0 },
    { anchor: "data", heading: "البيانات التي نجمعها", headingEn: "Data We Collect", body: "نجمع بيانات الهوية، وبيانات التوثيق للحرفيين، وبيانات الدفع اللازمة عبر نظام الضمان.", bodyEn: "We collect identity data, artisan verification docs, and payment data for the escrow system.", order: 1 },
    { anchor: "use", heading: "كيف نستخدم بياناتك", headingEn: "How We Use Your Data", body: "لتقديم الخدمة والتحقق ومعالجة المدفوعات. لا نبيع بياناتك لأي طرف ثالث.", bodyEn: "To provide the service, verify, and process payments. We never sell your data.", order: 2 },
    { anchor: "rights", heading: "حقوقك", headingEn: "Your Rights", body: "لك حق الوصول والتصحيح والحذف وسحب الموافقة في أي وقت.", bodyEn: "You may access, correct, delete your data, and withdraw consent anytime.", order: 3 },
    { anchor: "contact", heading: "التواصل", headingEn: "Contact", body: "لأي استفسار: privacy@asalahub.eg", bodyEn: "For inquiries: privacy@asalahub.eg", order: 4 },
  ] };
  return { key: "terms", title: "الشروط والأحكام", titleEn: "Terms & Conditions", version: "1.0", sections: [
    { anchor: "accept", heading: "قبول الشروط", headingEn: "Acceptance", body: "باستخدامك المنصة فإنك توافق على هذه الشروط بالكامل.", bodyEn: "By using the platform you fully accept these terms.", order: 0 },
    { anchor: "accounts", heading: "الحسابات والتوثيق", headingEn: "Accounts & Verification", body: "يلتزم الحرفيون بتقديم مستندات صحيحة. يحق للمنصة تعليق أي حساب مخالف.", bodyEn: "Artisans must provide valid documents. We may suspend violating accounts.", order: 1 },
    { anchor: "escrow", heading: "نظام الضمان المالي", headingEn: "Escrow System", body: "تُحجز المبالغ ولا تُحرَّر إلا بعد تأكيد الاستلام أو انتهاء مدة الحماية.", bodyEn: "Funds are held and released only after confirmation or protection period.", order: 2 },
    { anchor: "disputes", heading: "النزاعات", headingEn: "Disputes", body: "يتدخل فريق الوساطة لاتخاذ قرار عادل بناءً على أدلة الطرفين.", bodyEn: "Our mediation team resolves disputes fairly based on both parties' evidence.", order: 3 },
    { anchor: "commission", heading: "العمولات", headingEn: "Commissions", body: "تتقاضى المنصة عمولة على كل معاملة ناجحة.", bodyEn: "The platform charges a commission on each successful transaction.", order: 4 },
    { anchor: "liability", heading: "حدود المسؤولية", headingEn: "Liability", body: "المنصة وسيط موثوق ولا تتحمل مسؤولية خارج نطاق الضمان والتوثيق.", bodyEn: "The platform is a trusted intermediary, not liable beyond escrow/verification scope.", order: 5 },
  ] };
}
