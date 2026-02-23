class Controller {
  constructor(entidadeService) {
    this.entidadeService = entidadeService;
  }

  async listAllItems(req, res, next) {
    try {
      const dadosResultado = await this.entidadeService.getAllItems();

      return res.status(200).json(dadosResultado);
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }

  async listItemByID(req, res, next) {
    const { id } = req.params;

    try {
      const itemResultado = await this.entidadeService.getItemByID(Number(id));

      if (itemResultado !== null) {
        return res.status(200).send(itemResultado);
      } else {
        res.status(404).json({ message: "Item não foi encontrado" });
      }
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }

  async createItem(req, res, next) {
    const body = req.body;

    try {
      const itemCriado = await this.entidadeService.createItem(body);

      res.status(201).json(itemCriado);
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }

  async updateItem(req, res, next) {
    const { id } = req.params;
    const body = req.body;

    try {
      const isUpdated = await this.entidadeService.updateItem(body, Number(id));

      if (!isUpdated) {
        res.status(400).json({ message: "Item não pôde ser atualizado" });
      } else {
        res.status(200).json({ message: "Item atualizado com sucesso" });
      }
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }

  async deleteItem(req, res, next) {
    const { id } = req.params;

    try {
      const itemDeletado = await this.entidadeService.deleteItem(Number(id));

      if (itemDeletado !== null) {
        return res.status(200).json({ message: "Item removido" });
      } else {
        res.status(400).json({ message: "Item não pôde ser removido" });
      }
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }
}

module.exports = Controller;
