const { Router } = require("express");
const { getMyOrdersHandler, getOneOrderByIdHandler, setPackedStatusToOrder, setInTransitStatusToOrder, setCanceledStatusToOrder, setDeliveryStatusToOrder } = require("./order.service");
const { AuthGuard } = require("../auth/auth.guard");
const { permissionGuard } = require("../RBAC/rbac.guard");

const router = Router()
router.get("/", AuthGuard, getMyOrdersHandler)
router.get("/:id", AuthGuard, getOneOrderByIdHandler)
router.patch("/set-packed/:id", AuthGuard,permissionGuard(["Order.Packed"]), setPackedStatusToOrder)
router.patch("/set-in-transit/:id", AuthGuard,permissionGuard(["Order.InTransit"]), setInTransitStatusToOrder)
router.patch("/cancel/:id", AuthGuard, setCanceledStatusToOrder)
router.patch("/set-delivery/:id", AuthGuard, setDeliveryStatusToOrder)
module.exports = {
    OrderRoutes: router
}