import { model, Schema } from "mongoose";
import { IsActive, Role } from "./user.interface.js";
const authproviderschema = new Schema({
    provider: { type: String, required: true },
    providerId: { type: String, required: true }
}, {
    versionKey: false,
    _id: false
});
const useSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    // wallet: { type: Number },
    role: {
        type: String,
        enum: Object.values(Role)
    },
    phone: { type: Number },
    picture: { type: String, default: null },
    address: { type: String },
    isDeleted: { type: Boolean, default: false },
    isActive: {
        type: String,
        enum: Object.values(IsActive),
        default: IsActive.ACTIVE,
    },
    isVerified: { type: Boolean, default: false },
    auths: [authproviderschema],
}, {
    timestamps: true,
});
export const User = model("User", useSchema);
//# sourceMappingURL=user.model.js.map