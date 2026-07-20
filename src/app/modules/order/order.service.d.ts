import type { TOrder } from "./order.interface.js";
declare const createOrderIntoDB: (payload: Partial<TOrder>) => Promise<import("mongoose").Document<unknown, {}, TOrder, {}, import("mongoose").DefaultSchemaOptions> & TOrder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
declare const getAllOrdersFromDB: () => Promise<(import("mongoose").Document<unknown, {}, TOrder, {}, import("mongoose").DefaultSchemaOptions> & TOrder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
})[]>;
declare const getSingleOrderFromDB: (id: string) => Promise<(import("mongoose").Document<unknown, {}, TOrder, {}, import("mongoose").DefaultSchemaOptions> & TOrder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
declare const updateOrderInDB: (id: string, payload: Partial<TOrder>) => Promise<(import("mongoose").Document<unknown, {}, TOrder, {}, import("mongoose").DefaultSchemaOptions> & TOrder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
declare const deleteOrderFromDB: (id: string) => Promise<(import("mongoose").Document<unknown, {}, TOrder, {}, import("mongoose").DefaultSchemaOptions> & TOrder & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare const OrderService: {
    createOrderIntoDB: typeof createOrderIntoDB;
    getAllOrdersFromDB: typeof getAllOrdersFromDB;
    getSingleOrderFromDB: typeof getSingleOrderFromDB;
    updateOrderInDB: typeof updateOrderInDB;
    deleteOrderFromDB: typeof deleteOrderFromDB;
};
export {};
//# sourceMappingURL=order.service.d.ts.map