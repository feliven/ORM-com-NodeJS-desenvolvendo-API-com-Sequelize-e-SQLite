const Controller = require("./Controller.js");
const CategoriaServices = require("../services/CategoriaServices.js");

const pessoaServices = new CategoriaServices();

class CategoriaController extends Controller {
  constructor() {
    super(pessoaServices);
  }
}

module.exports = CategoriaController;
