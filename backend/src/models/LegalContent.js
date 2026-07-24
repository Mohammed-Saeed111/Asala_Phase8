import mongoose from "mongoose";
const sectionSchema = new mongoose.Schema({ anchor: String, heading: String, body: String, headingEn: String, bodyEn: String, order: { type: Number, default: 0 } }, { _id: false });
const legalContentSchema = new mongoose.Schema({
  key: { type: String, enum: ["terms","privacy"], required: true, unique: true },
  title: { type: String, required: true }, titleEn: { type: String, default: "" },
  version: { type: String, default: "1.0" }, effectiveDate: { type: Date, default: Date.now },
  sections: [sectionSchema],
}, { timestamps: true });
export default mongoose.models.LegalContent || mongoose.model("LegalContent", legalContentSchema);
