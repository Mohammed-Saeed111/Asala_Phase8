import mongoose from "mongoose";
const systemStatusSchema = new mongoose.Schema({
  key: { type: String, default: "global", unique: true },
  maintenanceMode: { type: Boolean, default: false },
  maintenanceMessage: { type: String, default: "نُجري تحديثات لتحسين تجربتك. سنعود قريبًا بإذن الله." },
  estimatedReturn: { type: Date },
  maintenanceSubscribers: [{ email: String, at: { type: Date, default: Date.now } }],
  banner: { active: { type: Boolean, default: false }, text: String, level: { type: String, enum: ["info", "warning"], default: "info" } },
}, { timestamps: true });
export default mongoose.models.SystemStatus || mongoose.model("SystemStatus", systemStatusSchema);
