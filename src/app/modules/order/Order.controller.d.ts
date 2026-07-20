import type { Request, Response, NextFunction } from "express";
declare const createOrder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const getAllOrders: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const getSingleOrder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const updateOrder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const deleteOrder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const OrderController: {
    createOrder: typeof createOrder;
    getAllOrders: typeof getAllOrders;
    getSingleOrder: typeof getSingleOrder;
    updateOrder: typeof updateOrder;
    deleteOrder: typeof deleteOrder;
};
export {};
//# sourceMappingURL=Order.controller.d.ts.map