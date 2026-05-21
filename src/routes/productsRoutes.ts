import { Router } from "express";
import { myMiddleware } from "../middlewares/myMiddleware"
import { ProductsController } from "../controllers/ProductsControlle";

const productsRoutes = Router()

const productsController = new ProductsController()

productsRoutes.get("/", productsController.index) 

productsRoutes.post("", myMiddleware, productsController.crate)

export {productsRoutes}