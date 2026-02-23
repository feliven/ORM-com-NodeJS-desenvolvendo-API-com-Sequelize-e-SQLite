const { where } = require("sequelize");
const dataSource = require("../models");

class Services {
  constructor(nomeDoModel) {
    this.model = nomeDoModel;
  }

  async getAllItems() {
    return dataSource[this.model].findAll();
  }

  async getItemByID(id) {
    return dataSource[this.model].findByPk(id);
  }

  async createItem(body) {
    return dataSource[this.model].create(body);
  }

  async updateItem(body, id) {
    const listOfUpdatedItems = dataSource[this.model].update(body, { where: { id: id } });

    if (listOfUpdatedItems[0] === 0) {
      return false;
    }
    return true;
  }

  async deleteItem(id) {
    return dataSource[this.model].destroy({ where: { id: id } });
  }
}

module.exports = Services;
