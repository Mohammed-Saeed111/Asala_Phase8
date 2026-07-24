import mongoose from "mongoose";
export const TICKET_CATEGORIES = ["general","escrow","payment","verification","technical","complaint"];
export const TICKET_STATUS = ["open","in_progress","resolved","closed"];
const replySchema = new mongoose.Schema({ by: { type: String, enum: ["user","support"], default: "user" }, name: String, message: String }, { timestamps: true });
const supportTicketSchema = new mongoose.Schema({
  ticketNumber: { type: String, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: { type: String, required: true }, email: { type: String, required: true }, phone: { type: String, default: "" },
  category: { type: String, enum: TICKET_CATEGORIES, default: "general" },
  subject: { type: String, required: true }, message: { type: String, required: true },
  status: { type: String, enum: TICKET_STATUS, default: "open" },
  priority: { type: String, enum: ["low","normal","high"], default: "normal" },
  replies: [replySchema],
}, { timestamps: true });
supportTicketSchema.pre("validate", function (next) { if (!this.ticketNumber) this.ticketNumber = "TKT-" + Date.now().toString().slice(-8); next(); });
export default mongoose.models.SupportTicket || mongoose.model("SupportTicket", supportTicketSchema);
