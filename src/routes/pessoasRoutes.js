const { Router } = require("express");
const PessoaController = require("../controllers/PessoaController.js");
const MatriculaController = require("../controllers/MatriculaController.js");

const router = Router();
const pessoaController = new PessoaController();
const matriculaController = new MatriculaController();

router.get("/pessoas", (req, res, next) => pessoaController.listAllItems(req, res, next));
router.get("/pessoas/:id", (req, res, next) => pessoaController.listItemByID(req, res, next));
router.post("/pessoas", (req, res, next) => pessoaController.createItem(req, res, next));
router.put("/pessoas/:id", (req, res, next) => pessoaController.updateItem(req, res, next));
// router.delete("/pessoas/:id", (req, res, next) => pessoaController.deleteItem(req, res, next));

router.get("/pessoas/:estudanteId/matriculas", (req, res, next) => pessoaController.getMatriculas(req, res, next));
router.post("/pessoas/matriculas", (req, res, next) => matriculaController.createItem(req, res, next));
router.post("/pessoas/:estudanteId/matriculas/", (req, res, next) => matriculaController.createItem(req, res, next));
router.delete("/pessoas/matriculas/:id", (req, res, next) => matriculaController.deleteItem(req, res, next));

module.exports = router;
