const { Router } = require("express");
const MatriculaController = require("../controllers/MatriculaController.js");

const router = Router();
const matriculaController = new MatriculaController();

router.get("/matriculas", (req, res, next) => matriculaController.listAllItems(req, res, next));
router.get("/matriculas/:id", (req, res, next) => matriculaController.listItemByID(req, res, next));
// router.post("/matriculas", (req, res, next) => matriculaController.createItem(req, res, next));
router.put("/matriculas/:id", (req, res, next) => matriculaController.updateItem(req, res, next));
router.delete("/matriculas/:id", (req, res, next) => matriculaController.deleteItem(req, res, next));

module.exports = router;
