const { Router } = require("express");
const { AuthGuard } = require("../auth/auth.guard");
const { createRoleHandler, createPermissionHandler, assignPermissionToRoleHandler } = require("./rbac.service");
const { assignPermissionToRoleValidation } = require("./validation");
const { permissionGuard } = require("./rbac.guard");

const router = Router()
router.post('/role',AuthGuard,permissionGuard(["Role.create"]),createRoleHandler)
router.post('/permission',AuthGuard,permissionGuard(["Role.create"]),createPermissionHandler)
router.post('/add-permission-to-role',AuthGuard,permissionGuard(["Role.create"]),assignPermissionToRoleValidation,assignPermissionToRoleHandler)
module.exports = {
    RbacRoutes: router
}