const express = require("express");
const router = express.Router();

const {
  getAllProduct,
  getProduct,
  createProduct,
  updateProduct,
  dltProduct,
} = require("../controllers/productController");

router.get("/", getAllProduct);
router.get("/:id", getProduct);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", dltProduct);

module.exports = router;
