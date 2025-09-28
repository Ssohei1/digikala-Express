const { validate, Joi } = require("express-validation");

const mobileValidation = validate({
    body: Joi.object({
        mobile: Joi.string().length(11).pattern(/^09\d{9}$/).required(),
    })
})
const otpValidation = validate({
    body: Joi.object({
        code: Joi.string().length(6).pattern(/^\d{6}$/).required(),
    })
})
module.exports = {
    mobileValidation,
    otpValidation
}