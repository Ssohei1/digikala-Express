const { Router } = require("express");
const { AuthGuard } = require("../auth/auth.guard");
const { addToBasketHandler, getUserBasketHandler } = require("./basket.service");
const { basketValidation } = require("./validation");

const router = Router()
router.post('/add',basketValidation, AuthGuard, addToBasketHandler)
router.get('/', AuthGuard, getUserBasketHandler)
module.exports = {
    BasketRoutes: router
}