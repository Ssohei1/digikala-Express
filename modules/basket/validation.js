const { validate, Joi } = require("express-validation");

const basketValidation = validate({
    body: Joi.object({
        productId: Joi.number().integer().required(),
        colorId: Joi.number().integer().optional(),
        sizeId: Joi.number().integer().optional(),
    })
})
module.exports = {
    basketValidation
}