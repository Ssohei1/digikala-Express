const createHttpError = require("http-errors")
const { ProductTypes } = require("../../common/constant/product.constant")
const { Product, ProductDetail, ProductColor, ProductSize } = require("./product.model")

async function createProductHandler(req, res, next) {
    try {
        const { title,
            description,
            price = undefined,
            count,
            type,
            colors,
            sizes,
            discount = undefined,
            active_discount = undefined,
            details
        } = req.body
        if (!Object.values(ProductTypes).includes(type)) {
            throw createHttpError(404, 'Invalid product type')
        }
        const product = await Product.create({
            title,
            description,
            price,
            count,
            discount,
            active_discount,
            type
        })
        if (details && Array.isArray(details)) {
            let detailList = []
            for (const item of details) {
                detailList.push({
                    key: item?.key,
                    value: item?.value,
                    productId: product.id
                })
            }
            if (detailList.length > 0) {
                await ProductDetail.bulkCreate(detailList)
            }
        }
        if (type == ProductTypes.Coloring) {
            if (colors && Array.isArray(colors)) {
                let colorList = []
                for (const item of colors) {
                    colorList.push({
                        color_name: item?.name,
                        color_code: item?.code,
                        productId: product.id,
                        price: item.price,
                        count: item.count,
                        discount: item.discount,
                        active_discount: item.active_discount,
                    })
                }
                if (colorList.length > 0) {
                    await ProductColor.bulkCreate(colorList)
                }
            }
        }
        if (type == ProductTypes.Sizing) {
            if (sizes && Array.isArray(sizes)) {
                let sizeList = []
                for (const item of sizes) {
                    sizeList.push({
                        size: item?.size,
                        productId: product.id,
                        price: item.price,
                        count: item.count,
                        discount: item.discount,
                        active_discount: item.active_discount,
                    })
                }
                if (sizeList.length > 0) {
                    await ProductSize.bulkCreate(sizeList)
                }
            }
        }
        return res.json({
            message: 'create post succussfully'
        })
    } catch (error) {
        next(error)
    }

}
async function getProducstHandler(req, res, next) {
    try {
        const products = await Product.findAll({})
        return res.json({
            products
        })
    } catch (error) {
        next(error)
    }
}
async function getProductByIdHandler(req, res, next) {
    try {
        const { id } = req.params
        const product = await Product.findOne({
            where: { id },
            include: [
                { model: ProductDetail, as: 'details' },
                { model: ProductColor, as: 'colors' },
                { model: ProductSize, as: 'sizes' }

            ]
        })
        if (!product) throw createHttpError(404, 'not found product')
        return res.json({
            product
        })
    } catch (error) {
        next(error)
    }
}
// async function removeProductByIdHandler(req, res, next) {
//     try {
//         const { id } = req.params
//         const product = await Product.destroy({
//             where: { id },
//         })
//         if(!product) throw createHttpError(404,'not found product')
//         return res.json({
//             message: 'deleted product succussfully'
//         })
//     } catch (error) {
//         next(error)
//     }
// }
async function removeProductByIdHandler(req, res, next) {
    try {
        const { id } = req.params
        const product = await Product.findByPk(id)
        if (!product) throw createHttpError(404, 'not found product')
        await product.destroy()
        return res.json({
            message: 'deleted product succussfully'
        })
    } catch (error) {
        next(error)
    }
}
module.exports = {
    createProductHandler,
    getProducstHandler,
    getProductByIdHandler,
    removeProductByIdHandler
}