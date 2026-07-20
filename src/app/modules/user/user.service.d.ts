import type { IUser } from "./user.interface.js";
declare const createUser: (payload: Partial<IUser>) => Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
declare const getMe: (userId: string) => Promise<{
    data: (import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null;
}>;
export declare const userService: {
    createUser: typeof createUser;
    getMe: typeof getMe;
};
export {};
//# sourceMappingURL=user.service.d.ts.map