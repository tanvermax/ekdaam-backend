/* eslint-disable @typescript-eslint/no-explicit-any */
export const Zodvalidation = (err) => {
    const errorSource = [];
    err.issues.forEach((issue) => {
        errorSource.push({
            path: issue.path[issue.path.length - 1],
            message: issue.message
        });
    });
    return {
        statusCode: 400,
        message: "ZOd-Error",
        errorSources: errorSource
    };
};
//# sourceMappingURL=zodValidation.js.map