const { Basket } = require("../modules/basket/basket.model");
const { Discount } = require("../modules/discount/discount.model");
const { Order, OrderItems } = require("../modules/order/order.model");
const { Payment } = require("../modules/payment/payment.model");
const { Product, ProductDetail, ProductColor, ProductSize } = require("../modules/product/product.model");
const { Role, RolePermission, Permission } = require("../modules/RBAC/rbac.model");

const { RefreshToken } = require("../modules/user/refreshtoken.model");
const { User, Otp } = require("../modules/user/user.model");
const sequelize = require("./sequelize.config");

async function initDatabse() {
    Product.hasMany(ProductDetail, { foreignKey: 'productId', sourceKey: 'id', as: 'details' })
    ProductDetail.belongsTo(Product, { foreignKey: 'productId', targetKey: "id" })

    Product.hasMany(ProductColor, { foreignKey: 'productId', sourceKey: 'id', as: 'colors' })
    ProductColor.belongsTo(Product, { foreignKey: 'productId', targetKey: "id" })

    Product.hasMany(ProductSize, { foreignKey: 'productId', sourceKey: 'id', as: 'sizes' })
    ProductSize.belongsTo(Product, { foreignKey: 'productId', targetKey: "id" })

    User.hasOne(Otp, { foreignKey: 'userId', as: 'otp', sourceKey: 'id' })
    Otp.hasOne(User, { foreignKey: 'otpId', as: 'otp', sourceKey: 'id' })
    Otp.belongsTo(User, { foreignKey: "userId", targetKey: "id" })

    Product.hasMany(Basket, { foreignKey: "productId", sourceKey: "id", as: 'basket' })
    Basket.belongsTo(Product, { foreignKey: 'productId', targetKey: "id", as: "product" })

    ProductColor.hasMany(Basket, { foreignKey: "colorId", sourceKey: "id", as: 'basket' })
    Basket.belongsTo(ProductColor, { foreignKey: 'colorId', targetKey: "id", as: "color" })

    ProductSize.hasMany(Basket, { foreignKey: "sizeId", sourceKey: "id", as: 'basket' })
    Basket.belongsTo(ProductSize, { foreignKey: 'sizeId', targetKey: "id", as: "size" })

    User.hasMany(Basket, { foreignKey: "userId", sourceKey: "id", as: 'basket' })
    Basket.belongsTo(User, { foreignKey: 'userId', targetKey: "id", as: "user" })

    Basket.hasMany(Discount, { foreignKey: "discountId", sourceKey: "id", as: "discount" })


    // Order.hasMany(OrderItems, { foreignKey: "orderId", sourceKey: "id", as: "items" })
    Order.hasMany(OrderItems, { foreignKey: "orderId", sourceKey: "id", as: "items", onDelete: "CASCADE" })
    OrderItems.belongsTo(Order, { foreignKey: "orderId", targetKey: "id" })

    OrderItems.belongsTo(Product, { foreignKey: 'productId', targetKey: "id", as: "product" })
    OrderItems.belongsTo(ProductColor, { foreignKey: 'colorId', targetKey: "id", as: "color" })
    OrderItems.belongsTo(ProductSize, { foreignKey: 'sizeId', targetKey: "id", as: "size" })

    User.hasMany(Order, { foreignKey: "userId", sourceKey: "id", as: "orders" })

    Order.hasOne(Payment, { foreignKey: "peymentId", sourceKey: "id", as: "payment", onDelete: "CASCADE" })
    Payment.hasOne(Order, { foreignKey: "orderId", sourceKey: "id", as: "order", onDelete: "CASCADE" })
    User.hasMany(Payment, { foreignKey: "userId", sourceKey: "id", as: "payment" })

    // Role.hasMany(RolePermission, { foreignKey: "roleId", sourceKey: "id", as: "permissions" })
    // RolePermission.belongsTo(Role, { foreignKey: "roleId", targetKey: "id",as:"role" })
    // Permission.hasMany(RolePermission, { foreignKey: "permissionId", sourceKey: "id", as: "roles" })
    // RolePermission.belongsTo(Permission, { foreignKey: "permissionId", targetKey: "id" })
    // Role.hasMany(User, { foreignKey: "roleId", sourceKey: 'id', as: 'users'  })
    // User.belongsTo(Role, { foreignKey: "roleId", targetKey: 'id'})



    /////
    // Role ↔ RolePermission
    Role.hasMany(RolePermission, { as: "rolePermissions", foreignKey: "roleId" });
    RolePermission.belongsTo(Role, { foreignKey: "roleId" });

    // Permission ↔ RolePermission
    Permission.hasMany(RolePermission, { as: "rolePermissions", foreignKey: "permissionId" });
    RolePermission.belongsTo(Permission, { as: "permission", foreignKey: "permissionId" });

    // User ↔ Role
    Role.hasMany(User, { foreignKey: "roleId", as: "users" });
    User.belongsTo(Role, { foreignKey: "roleId", as: "role" });

    //////


    // RefreshToken.sync({})
    // Discount.sync({})
    // Basket.sync({})
    // await sequelize.sync({ alter: true })
}
module.exports = initDatabse