const errorMiddleware = (err, req, res, next)=>{
    console.log(err);

    const statusCode = err.status || err.statusCode || 500;

    return res.status(statusCode).json({
        success:false,
        message:
        statusCode === 500?"Internal Server Error":err.message || "Something went wrong",
    });
}

module.exports = errorMiddleware;