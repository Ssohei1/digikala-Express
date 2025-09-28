const { config } = require('dotenv')
const express = require('express')
const sequelize = require('./config/sequelize.config')
const initDatabse = require('./config/models.initial')
const { ProductRoutes } = require('./modules/product/product.routes')
const { AuthRoutes } = require('./modules/auth/router')
const { BasketRoutes } = require('./modules/basket/basket.route')
const {mainRouter} = require('./app.routes')
const { notFoundHandler, allExeptionHandler } = require('./common/exeption/notfound')
const swaggerConfig = require('./config/swagger.config')
require('./config/sequelize.config')
config()
async function main() {
    const app = express()
    await initDatabse()
    app.use(express.json())
    app.use(express.urlencoded({ extended: true }))
    app.use(mainRouter)
    swaggerConfig(app)
    notFoundHandler(app)
    allExeptionHandler(app)
    let port = process.env.PORT ?? 3000
    app.listen(port, () => {
        console.log('server run: http://localhost:' + port);

    })
}
main()