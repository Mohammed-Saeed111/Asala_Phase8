// ========================================================
// backend/src/app.js
// ========================================================
import systemRoutes from "./routes/systemRoutes.js";
import { maintenanceGate } from "./middlewares/maintenanceMiddleware.js";

// النقطة 3: فعّل بوابة الصيانة (بعد express.json()، تُطبّق على كل /api عدا system/auth):
app.use("/api", maintenanceGate);

app.use("/api/system", systemRoutes);

// ملاحظة .env للبريد الفعلي (اختياري للإنتاج):
//   SMTP_HOST=  SMTP_PORT=587  SMTP_USER=  SMTP_PASS=  MAIL_FROM="أصالة هب <no-reply@asalahub.eg>"
