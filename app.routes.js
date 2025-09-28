const { Router } = require("express");
const { ProductRoutes } = require("./modules/product/product.routes");
const { AuthRoutes } = require("./modules/auth/router");
const { BasketRoutes } = require("./modules/basket/basket.route");
const { PaymentRoutes } = require("./modules/payment/payment.routes");
const { OrderRoutes } = require("./modules/order/order.routes");
const { RbacRoutes } = require("./modules/RBAC/rback.routes");

const mainRouter = Router()
mainRouter.use('/product', ProductRoutes)
mainRouter.use('/auth', AuthRoutes)
mainRouter.use('/basket', BasketRoutes)
mainRouter.use('/payment', PaymentRoutes)
mainRouter.use("/order",OrderRoutes)
mainRouter.use("/rbac",RbacRoutes)
module.exports = {
    mainRouter
}