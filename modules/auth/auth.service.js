const createHttpError = require("http-errors")
const { User, Otp } = require("../user/user.model")
const jwt = require("jsonwebtoken")
const { config } = require("dotenv")
const { RefreshToken } = require("../user/refreshtoken.model")
const kavenegar = require('kavenegar')
config()
async function sendOtpHandler(req, res, next) {
    try {
        const { mobile } = req.body
        const code = Math.floor(Math.random() * 99999 - 10000) + 10000
        let user = await User.findOne({
            where: { mobile }
        })
        let otp = null
        if (!user) {
            user = await User.create({
                mobile
            })
            otp = await Otp.create({
                code,
                expires_in: new Date(Date.now() + 1000 * 60),
                userId: user.id
            })
            // const kavenegarApi = kavenegar.KavenegarApi({
            //     apikey: process.env.KAVENEGAR_APIKEY
            // })
            // kavenegarApi.Send({
            //     message: `کد تایید 'digikala' 
            //     code:${code}`,
            //     sender: "2000660110",
            //     receptor: mobile
            // })
            return res.json({
                message: 'otp send successfully',
                code
            })
        } else {
            otp = await Otp.findOne({ where: { userId: user?.id } })
            otp.code = code
            otp.expires_in = new Date(Date.now() + 1000 * 60)
            console.log("test");

            // const kavenegarApi = kavenegar.KavenegarApi({
            //     apikey: process.env.KAVENEGAR_APIKEY
            // })
            // kavenegarApi.Send({
            //     message: `کد تایید 'digikala' 
            //     code:${code}`,
            //     sender: "2000660110",
            //     receptor: mobile
            // })
            await otp.save();
            return res.json({
                message: 'otp send successfully',
                code
            })
        }

    } catch (error) {
        next(error)
    }
}
async function checkOtpHandler(req, res, next) {
    try {
        const { mobile, code } = req.body
        let user = await User.findOne({
            where: { mobile },
            include: [
                { model: Otp, as: 'otp' }
            ]
        })
        if (!user) {
            throw createHttpError(401, 'user not found')
        }
        if (user?.otp?.code !== code) {
            throw createHttpError(401, 'otp code is invalid')
        }
        if (user?.otp?.expires_in < new Date()) {
            throw createHttpError(401, 'otp code is expired')

        }
        const { accessToken, refreshToken } = generateTokens({ userId: user.id })
        return res.json({
            message: 'logged in successfully',
            accessToken,
            refreshToken
        })

    } catch (error) {
        next(error)
    }
}
async function verifyRefreshTokenHandler(req, res, next) {
    try {
        const { refreshToken: token } = req.body
        if (!token) throw createHttpError(401, 'login on your account')
        const verify = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET)
        if (verify?.userId) {
            const user = await User.findByPk(verify?.userId)
            if (!user) throw createHttpError(401, 'login on your account')
            const existToken = await RefreshToken.findOne({
                where: { token }
            })
            console.log(token);

            if (existToken) throw createHttpError(401, 'token expired')
            await RefreshToken.create({
                token,
                userId: user.id
            })
            const { accessToken, refreshToken } = generateTokens({ userId: user.id })
            return res.json({
                accessToken,
                refreshToken
            })
        }
    } catch (error) {
        next(error)
    }
}
function generateTokens(payload) {
    const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } = process.env
    const accessToken = jwt.sign(payload, ACCESS_TOKEN_SECRET, {
        expiresIn: '7d'
    })
    const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, {
        expiresIn: '30d'
    })
    return {
        accessToken,
        refreshToken
    }
}
module.exports = {
    sendOtpHandler,
    checkOtpHandler,
    verifyRefreshTokenHandler
}