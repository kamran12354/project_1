import express from "express";
 
import { CreateProduct, deleteProduct, getProducts, updatedProduct } from "../controllers/product.controllers.js";

const router = express.Router();


router.get("/",getProducts);


router.post("/",CreateProduct);


router.put ("/:id",updatedProduct)


router.delete("/:id",deleteProduct);

export default router;