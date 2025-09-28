const createHttpError = require("http-errors")
const { User } = require("../user/user.model")
const { Role, RolePermission, Permission } = require("./rbac.model")

function permissionGuard(requiredPermissions = []) {
    return async function (req, res, next) {

        try {
            const { id: userId } = req.user
            if (!userId) throw createHttpError(401, "login to your account")
            let user = await User.findByPk(userId, {
                include: [
                    {
                        model: Role,
                        as: "role",
                        include: [
                            {
                                model: RolePermission,
                                as: "rolePermissions",
                                include: [
                                    { model: Permission, as: "permission" }
                                ]
                            }
                        ]
                    }
                ]
            })


            if (!user || !user.role) throw createHttpError(403, "forBidden")
            // console.log(user?.role?.rolePermissions);
            const userPermissions = user?.role?.rolePermissions.map(pr => pr.permission?.title)
            const hasAllPermissions = requiredPermissions.every(p => userPermissions.includes(p))
            if (!hasAllPermissions) throw createHttpError(400, "you dont have permission")
            next()
        } catch (error) {
            next(error)
        }
    }
}
module.exports = {
    permissionGuard
}