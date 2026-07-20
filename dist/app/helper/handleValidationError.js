import mongoose from "mongoose";
export const handleValidationerror = (err) => {
    const errorSources = [];
    const errors = Object.values(err.errors);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    errors.forEach((errorObject) => {
        errorSources.push({
            path: errorObject.path,
            message: errorObject.message
        });
    });
    return {
        statusCode: 400,
        message: "Validation error",
        errorSources: errorSources
    };
};
//# sourceMappingURL=handleValidationError.js.map