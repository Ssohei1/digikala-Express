const { default: axios } = require("axios");
const createHttpError = require("http-errors");

async function zarinpalRequest(amount = amount * 10, user, description = 'خرید محصول',) {
    const result = await axios.post(process.env.ZARINPAL_REQUEST_URL, {
        merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        callback_url: process.env.ZARINPAL_CALLBACK_URL,
        amount,
        description,
        metadata: {
            mobile: user?.mobile,
            email: 'example@gmail.com'
        }
    }, {
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res => res.data)
        .catch((err) => {
            console.log(err);
            return err
        })
    if (result?.data?.authority) {
        return {
            authority: result?.data?.authority,
            payment_url: `${process.env.ZARINPAL_GATEWAY}/${result?.data?.authority}`
        }
    } else {
        throw createHttpError(400, 'zarinpal service not available')
    }
}
async function zarinpalVerify(amount, authority) {
    const result = await axios.post(process.env.ZARINPAL_VERIFY_URL, {
        merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        amount,
        authority
    }, {
        headers: {
            "Content-Type": "application/json"
        }
    }).then(res => res.data)
        .catch((err) => {
            console.log(err);
            return err
        })
    if (result?.data?.code === 100) {
        return result?.data
    } else if (result?.data?.code === 101) {
        throw createHttpError(409, 'Already verified payment')
    }
    throw createHttpError(400, 'something is wrong')

}
module.exports = {
    zarinpalRequest,
    zarinpalVerify
}