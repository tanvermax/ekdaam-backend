import httpStatus from 'http-status-codes';
import type { IAuthProvider, IUser } from "./user.interface.js";
import bcryptjs from "bcryptjs"
import { User } from './user.model.js';
import AppError from '../../errorHelper/AppError.js';

const createUser = async (payload: Partial<IUser>) => {
    try {
        const { email, password, ...rest } = payload;

        // 💡 টাইপস্ক্রিপ্ট এবং ডাটাবেজ সেফটি চেক
        if (!email || !password) {
            throw new AppError(httpStatus.BAD_REQUEST, "Email and password are required");
        }

        console.log("USER :", payload);

        // ✅ এখন এখানে আর কোনো টাইপ এরর দিবে না, কারণ TypeScript জানে email এখানে নিশ্চিতভাবে string
        const isUserExit = await User.findOne({ email });

        if (isUserExit) {
            throw new AppError(httpStatus.BAD_REQUEST, "User already exists")
        }

        const hashpassword = await bcryptjs.hash(password, 10); // টাইপ কাস্টিং (as string) আর লাগবে না

        const authprovider: IAuthProvider = { provider: "creadentials", providerId: email };

        const user = await User.create([
            {
                email,
                password: hashpassword,
                auths: [authprovider],
                ...rest,
            }
        ]);

        return user;

    } catch (error) {
        console.log(error);
        throw error; // গ্লোবাল এরর হ্যান্ডলারে পাঠানোর জন্য এটি থ্রো করা ভালো
    }
}

const getMe = async (userId: string) => {
    const user = await User.findById(userId).select("-password");
    return {
        data: user
    }
};

export const userService = {
    createUser, getMe
}