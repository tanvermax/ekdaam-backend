import { OrderService } from "./order.service.js";
import { StatusCodes } from "http-status-codes";
const createOrder = async (req, res, next) => {
    try {
        const orderData = req.body;
        const result = await OrderService.createOrderIntoDB(orderData);
        res.status(StatusCodes.CREATED).json({
            success: true,
            statusCode: StatusCodes.CREATED,
            message: "অর্ডারটি সফলভাবে সম্পন্ন হয়েছে!",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const getAllOrders = async (req, res, next) => {
    try {
        const result = await OrderService.getAllOrdersFromDB();
        res.status(StatusCodes.OK).json({
            success: true,
            statusCode: StatusCodes.OK,
            message: "সব অর্ডার সফলভাবে আনা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const getSingleOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await OrderService.getSingleOrderFromDB(id);
        if (!result) {
            res.status(StatusCodes.NOT_FOUND).json({
                success: false,
                statusCode: StatusCodes.NOT_FOUND,
                message: "অর্ডারটি পাওয়া যায়নি",
            });
            return;
        }
        res.status(StatusCodes.OK).json({
            success: true,
            statusCode: StatusCodes.OK,
            message: "নির্দিষ্ট অর্ডারের বিবরণী সফলভাবে আনা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const updateOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const result = await OrderService.updateOrderInDB(id, updatedData);
        if (!result) {
            res.status(StatusCodes.NOT_FOUND).json({
                success: false,
                statusCode: StatusCodes.NOT_FOUND,
                message: "আপডেট করার জন্য অর্ডারটি পাওয়া যায়নি",
            });
            return;
        }
        res.status(StatusCodes.OK).json({
            success: true,
            statusCode: StatusCodes.OK,
            message: "অর্ডারটি সফলভাবে আপডেট করা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const deleteOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await OrderService.deleteOrderFromDB(id);
        if (!result) {
            res.status(StatusCodes.NOT_FOUND).json({
                success: false,
                statusCode: StatusCodes.NOT_FOUND,
                message: "ডিলিট করার জন্য অর্ডারটি পাওয়া যায়নি",
            });
            return;
        }
        res.status(StatusCodes.OK).json({
            success: true,
            statusCode: StatusCodes.OK,
            message: "অর্ডারটি সফলভাবে ডিলিট করা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
export const OrderController = {
    createOrder,
    getAllOrders,
    getSingleOrder,
    updateOrder,
    deleteOrder,
};
//# sourceMappingURL=Order.controller.js.map