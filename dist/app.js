import express, {} from "express";
import cookieParser from "cookie-parser";
import "./app/config/passport.js";
import { router } from "./app/routes/index.js";
import notFounde from "./app/middleware/notFounde.js";
import { globalErrorHandler } from "./app/middleware/globalerrorhandler.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// ১. অনুমোদিত অরিজিনগুলোর লিস্ট
const allowedOrigins = [
    "http://localhost:5000",
    "http://localhost:3000",
];
// ২. কাস্টম মিডলওয়্যার (CORS, প্রি-ফ্লাইট OPTIONS এবং ক্যাশ কন্ট্রোল একসাথে হ্যান্ডেল করার জন্য)
app.use((req, res, next) => {
    const origin = req.headers.origin;
    // অরিজিন চেক করে ডায়নামিকালি সেট করা
    if (allowedOrigins.includes(origin)) {
        res.header("Access-Control-Allow-Origin", origin);
    }
    else if (!origin) {
        // মোবাইল অ্যাপ বা পোস্টম্যানের মতো টুলস থেকে রিকোয়েস্ট আসলে (যেখানে অরিজিন থাকে না)
        res.header("Access-Control-Allow-Origin", "*");
    }
    res.header("Access-Control-Allow-Credentials", "true");
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,PATCH,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    // ক্যাশ প্রিভেনশন হেডার
    res.header("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.header("Pragma", "no-cache");
    res.header("Expires", "0");
    res.header("Surrogate-Control", "no-store");
    // প্রি-ফ্লাইট (OPTIONS) রিকোয়েস্ট সরাসরি হ্যান্ডেল করা
    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }
    next();
});
app.use(cookieParser());
// ৩. API রাউটস
app.use("/api/v1", router);
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to jcs Ekdaam Database backend system",
    });
});
app.use(notFounde);
app.use(globalErrorHandler);
export default app;
//# sourceMappingURL=app.js.map