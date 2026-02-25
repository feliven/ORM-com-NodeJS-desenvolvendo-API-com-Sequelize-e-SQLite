const { Router } = require("express");
const CategoriaController = require("../controllers/CategoriaController.js");

const router = Router();
const categoriaController = new CategoriaController();

router.get("/categorias", (req, res, next) => categoriaController.listAllItems(req, res, next));
router.get("/categorias/:id", (req, res, next) => categoriaController.listItemByID(req, res, next));
router.post("/categorias", (req, res, next) => categoriaController.createItem(req, res, next));
router.put("/categorias/:id", (req, res, next) => categoriaController.updateItem(req, res, next));
// router.delete("/categorias/:id", (req, res, next) => categoriaController.deleteItem(req, res, next));

module.exports = router;
