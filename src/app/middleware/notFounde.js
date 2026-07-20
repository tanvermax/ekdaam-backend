import httpStatus from "http-status-codes";
import AppError from "../errorHelper/AppError.js";
const notFounde = (req, res, next) => {
    //     res.status(httpStatus.NOT_FOUND).json({
    //     success:false,
    //     message:"ROutte Not founde"
    // })
    next(new AppError(httpStatus.NOT_FOUND, 'ROutte Not founde'));
};
export default notFounde;
//# sourceMappingURL=notFounde.js.map