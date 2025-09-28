const { DataTypes } = require("sequelize");
const sequelize = require("../../config/sequelize.config");
const { ProductTypes } = require("../../common/constant/product.constant");

const Product = sequelize.define('product', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.DECIMAL, allowNull: true },
    discount: { type: DataTypes.INTEGER, allowNull: true },
    active_discount: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: false },
    type: { type: DataTypes.ENUM(...Object.values(ProductTypes)) },
    count: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
    modelName: 'product', createdAt: 'created_at', updatedAt: 'updated_at'
})
const ProductDetail = sequelize.define('product_detail', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    key: { type: DataTypes.STRING },
    value: { type: DataTypes.STRING },
    productId: { type: DataTypes.INTEGER },
}, {
    modelName: 'product-detail', createdAt: 'created_at', updatedAt: 'updated_at'
})
const ProductColor = sequelize.define('product_color', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    color_name: { type: DataTypes.STRING },
    color_code: { type: DataTypes.STRING },
    productId: { type: DataTypes.INTEGER },
    price: { type: DataTypes.DECIMAL, defaultValue: 0 },
    count: { type: DataTypes.INTEGER, defaultValue: 0 },
    discount: { type: DataTypes.INTEGER, allowNull: true },
    active_discount: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
    modelName: 'produc_color', createdAt: 'created_at', updatedAt: 'updated_at'
})
const ProductSize = sequelize.define('product_size', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    size: { type: DataTypes.STRING },
    productId: { type: DataTypes.INTEGER },
    price: { type: DataTypes.DECIMAL, defaultValue: 0 },
    count: { type: DataTypes.INTEGER, defaultValue: 0 },
    discount: { type: DataTypes.INTEGER },
    active_discount: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
    modelName: 'product_size', createdAt: 'created_at', updatedAt: 'updated_at'
})
module.exports = {
    Product,
    ProductDetail,
    ProductColor,
    ProductSize
}