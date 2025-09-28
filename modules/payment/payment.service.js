const createHttpError = require("http-errors")
const { OrderStatus } = require("../../common/constant/order.constant")
const { getBasketByUserId } = require("../basket/basket.service")
const { Order, OrderItems } = require("../order/order.model")
const { zarinpalRequest, zarinpalVerify } = require("../services/zarinpal.service")
const { Payment } = require("./payment.model")
const { Basket } = require("../basket/basket.model")

async function PaymentBasketHandler(req, res, next) {
    try {
        const { id: userId } = req.user
        const { basket, finalAmount, totalDiscount, totalAmount } = await getBasketByUserId(userId)
        const payment = await Payment.create({
            userId,
            status: false,
            amount: finalAmount
        })
        const order = await Order.create({
            paymentId: payment.id,
            status: OrderStatus.Pending,
            userId,
            address: "Tehran - Narmak - Dafarzadeh streat, 41",
            total_amount: totalAmount,
            discount_amount: totalDiscount,
            final_amount: finalAmount,
        })
        payment.orderId = order.id
        let orderList = []
        for (const item of basket) {
            let items = []
            if (item?.colors?.length > 0) {
                items = item?.colors?.map(color => {
                    return {
                        orderId: order.id,
                        productId: item?.id,
                        colorId: color?.id,
                        count: color?.count
                    }
                })
            } else if (item?.sizes?.length > 0) {
                items = item?.sizes?.map(size => {
                    return {
                        orderId: order.id,
                        productId: item?.id,
                        sizeId: size?.id,
                        count: size?.count
                    }
                })
            } else {
                items = [
                    {
                        orderId: order.id,
                        productId: item?.id,
                        count: item?.count
                    }
                ]
            }

            orderList.push(...items)
        }
        await OrderItems.bulkCreate(orderList)
        const result = await zarinpalRequest(payment?.amount, req?.user)
        payment.authority = result.authority
        await payment.save()
        return res.json(result)
    } catch (error) {
        next(error)
    }
}
async function paymentVerifyHandler(req, res, next) {
    try {
        const { Authority, Status } = req?.query
        if (Status == "OK" && Authority) {
            const payment = await Payment.findOne({ where: { authority: Authority } })
            if (!payment) throw createHttpError(404, "payment not found")
            const result = await zarinpalVerify(payment?.amount, payment?.authority)
            if (result) {
                payment.status = true
                payment.refId = result?.ref_id ?? "34252"
                const order = await Order.findByPk(payment.orderId)
                if (!order) throw createHttpError(404, "not found order")
                order.status = OrderStatus.InProcess
                await payment.save()
                await order.save()
                await Basket.destroy({ where: { userId: payment.userId } })
                return res.redirect("http://frontenddomain.com/payment?status=success")
            } else {
                await Payment.destroy({ where: { id: payment?.id } })
                await Order.destroy({ where: { id: payment?.orderId } })
            }

            return res.redirect("http://frontenddomain.com/payment?status=failur")
        }
    } catch (error) {
        // next(error)
        res.redirect("http://frontenddomain.com/payment?status=failur")
    }
}
module.exports = {
    PaymentBasketHandler,
    paymentVerifyHandler
}