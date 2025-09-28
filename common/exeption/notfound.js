function notFoundHandler(app) {

    app.use((req, res, next) => {
        res.status(404).json({
            message: 'not found route'
        })
    })
}
function allExeptionHandler(app) {

    app.use((err, req, res, next) => {
        const status = err?.status || 505
        let message = err?.message || 'internal server error'
        if (err?.name == 'ValidationError') {
            const { details } = err
            message = details?.body?.[0]?.message || 'internal server error'
        }
        res.status(status).json({
            message
        })
    })
}
module.exports = {
    notFoundHandler,
    allExeptionHandler

}