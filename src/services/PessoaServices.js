const Services = require("./Services.js");
// const dataSource = require("../models");

class PessoaServices extends Services {
  constructor() {
    super("Pessoa");
  }

  //   constructor(nomeDoModel) {
  //     this.model = nomeDoModel;
  //   }

  // this.model = 'Pessoa'

  //   async getAll() {
  //     const dadosResultado = await dataSource[Pessoa].findAll();
  //   }
}

module.exports = PessoaServices;
