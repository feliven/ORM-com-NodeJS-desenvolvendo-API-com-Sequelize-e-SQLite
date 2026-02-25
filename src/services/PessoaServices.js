const Services = require("./Services.js");
// const dataSource = require("../models");

class PessoaServices extends Services {
  constructor() {
    super("Pessoa");
  }

  async getMatriculaByPessoa(id) {
    const estudante = await super.getItemByID(id);
    const listaMatriculas = await estudante.getAulasMatriculadas();
    return listaMatriculas;
  }
}

module.exports = PessoaServices;
