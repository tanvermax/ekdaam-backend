/* eslint-disable @typescript-eslint/no-unused-vars */
import mongoose from "mongoose";
export const handleCastError = (err) => {
    return {
        statusCode: 400,
        message: "invalid mongoDB Object id"
    };
};
//# sourceMappingURL=handleCastError.js.map