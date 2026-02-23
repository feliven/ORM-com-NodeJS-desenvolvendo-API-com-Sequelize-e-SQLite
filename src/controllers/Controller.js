class Controller {
  constructor(entidadeService) {
    this.entidadeService = entidadeService;
  }

  async listAll(req, res, next) {
    try {
      const dadosResultado = await this.entidadeService.getAll();

      return res.status(200).json(dadosResultado);
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }
}

module.exports = Controller;
