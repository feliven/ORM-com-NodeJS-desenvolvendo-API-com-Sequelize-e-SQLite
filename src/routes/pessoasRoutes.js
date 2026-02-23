const { Router } = require("express");
const PessoaController = require("../controllers/PessoaController.js");

const router = Router();
const pessoaController = new PessoaController();

router.get("/pessoas", (req, res, next) => pessoaController.listAll(req, res, next));

module.exports = router;
