import express from "express";
import * as productController from "../controllers/productController.js";

const router = express.Router();
router.get("/getProduct/:productId",productController.getProduct);
router.get("/get",productController.getProducts);
router.post("/addProduct",productController.createProduct)
router.patch("/updateProduct/:productId",productController.updateProduct)
router.delete("/delete/:productId",productController.deleteProduct)

export default router