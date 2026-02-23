const { Router } = require("express");
const PessoaController = require("../controllers/PessoaController.js");

const router = Router();
const pessoaController = new PessoaController();

router.get("/pessoas", (req, res, next) => pessoaController.listAllItems(req, res, next));
router.get("/pessoas/:id", (req, res, next) => pessoaController.listItemByID(req, res, next));
router.post("/pessoas", (req, res, next) => pessoaController.createItem(req, res, next));
router.put("/pessoas/:id", (req, res, next) => pessoaController.updateItem(req, res, next));
router.delete("/pessoas/:id", (req, res, next) => pessoaController.deleteItem(req, res, next));

module.exports = router;
