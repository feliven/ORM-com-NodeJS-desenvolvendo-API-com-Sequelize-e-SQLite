const { Router } = require("express");
const CursoController = require("../controllers/CursoController.js");

const router = Router();
const cursoController = new CursoController();

router.get("/cursos", (req, res, next) => cursoController.listAllItems(req, res, next));
router.get("/cursos/:id", (req, res, next) => cursoController.listItemByID(req, res, next));
router.post("/cursos", (req, res, next) => cursoController.createItem(req, res, next));
router.put("/cursos/:id", (req, res, next) => cursoController.updateItem(req, res, next));
// router.delete("/cursos/:id", (req, res, next) => cursoController.deleteItem(req, res, next));

module.exports = router;
