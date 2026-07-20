// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const handleDuplicateError = (err) => {
    const matchedArray = err.match(/"([^"]*)"/);
    return {
        statusCode: 400,
        message: `${matchedArray[1]} already exit`,
    };
};
//# sourceMappingURL=handleDuplicateError.js.map