const { Router } = require("express");
const { sendOtpHandler, checkOtpHandler, verifyRefreshTokenHandler } = require("./auth.service");
const { AuthGuard } = require("./auth.guard");
const { mobileValidation, otpValidation } = require("./validation");

const router = Router()
router.post('/send-otp', mobileValidation, sendOtpHandler)
router.post('/check-otp', checkOtpHandler)
router.post('/refresh-token', verifyRefreshTokenHandler)
router.get('/check-login', AuthGuard, (req, res, next) => {
    res.json(req?.user ?? {})
})
module.exports = {
    AuthRoutes: router
}