const Services = require("./Services.js");
// const dataSource = require("../models");

class PessoaServices extends Services {
  constructor() {
    super("Pessoa");
  }

  // constructor(nomeDoModel) {
  //   this.model = nomeDoModel;
  // }

  // this.model = 'Pessoa'

  // async getAllItems() {
  //   return dataSource[Pessoa].findAll();
  // }

  // async getItemByID(id) {
  //   return dataSource[Pessoa].findByPk(id);
  // }

  // async createItem(body) {
  // ...
}

module.exports = PessoaServices;
