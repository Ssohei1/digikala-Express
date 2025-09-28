const { Router } = require("express");
const { AuthGuard } = require("../auth/auth.guard");
const { PaymentBasketHandler, paymentVerifyHandler } = require("./payment.service");

const router = Router()
router.post('/', AuthGuard, PaymentBasketHandler)
router.get('/callback', paymentVerifyHandler)
module.exports = {
    PaymentRoutes: router
}