const { Router } = require("express")
const checkRole = require("../middleware/role.middleware")
const controller = require("../controller/product.controller")

const router = Router()

// USER | ADMIN | SUPERADMIN
router.get(
  "/",
  checkRole(["user", "admin", "superadmin"]),
  controller.getAllProducts
)

router.get(
  "/:id",
  checkRole(["user", "admin", "superadmin"]),
  controller.getOneProduct
)

// ADMIN | SUPERADMIN
router.post(
  "/",
  checkRole(["admin", "superadmin"]),
  controller.addProduct
)

router.put(
  "/:id",
  checkRole(["admin", "superadmin"]),
  controller.updateProduct
)

// FAQAT SUPERADMIN
router.delete(
  "/:id",
  checkRole(["superadmin"]),
  controller.deleteProduct
)

module.exports = router


