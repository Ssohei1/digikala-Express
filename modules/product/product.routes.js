const { Router } = require("express");
const { createProductValidation } = require("./validation");
const { createProductHandler, getProducstHandler, getProductByIdHandler, removeProductByIdHandler } = require("./product.service");
const { permissionGuard } = require("../RBAC/rbac.guard");
const { AuthGuard } = require("../auth/auth.guard");


const router = Router()
router.post('/', AuthGuard, permissionGuard(["Product.Read"]), createProductValidation, createProductHandler)
router.get('/', AuthGuard, permissionGuard(["Product.Read"]), getProducstHandler)
router.get('/:id', AuthGuard, permissionGuard(["Product.Read"]), getProductByIdHandler),
router.delete('/:id', AuthGuard, permissionGuard(["Product.Delete"]), removeProductByIdHandler),
    module.exports = {
        ProductRoutes: router
    }
