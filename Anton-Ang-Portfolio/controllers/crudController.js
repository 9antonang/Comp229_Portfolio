function createCrudController(Model) {
  return {
    getAll: async (req, res, next) => {
      try {
        res.json(await Model.find().sort({ createdAt: -1 }));
      } catch (error) {
        next(error);
      }
    },
    getById: async (req, res, next) => {
      try {
        const document = await Model.findById(req.params.id);
        if (!document) return res.status(404).json({ message: 'Resource not found' });
        res.json(document);
      } catch (error) {
        next(error);
      }
    },
    create: async (req, res, next) => {
      try {
        res.status(201).json(await Model.create(req.body));
      } catch (error) {
        next(error);
      }
    },
    update: async (req, res, next) => {
      try {
        const document = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true, runValidators: true
        });
        if (!document) return res.status(404).json({ message: 'Resource not found' });
        res.json(document);
      } catch (error) {
        next(error);
      }
    },
    remove: async (req, res, next) => {
      try {
        const document = await Model.findByIdAndDelete(req.params.id);
        if (!document) return res.status(404).json({ message: 'Resource not found' });
        res.json(document);
      } catch (error) {
        next(error);
      }
    },
    removeAll: async (req, res, next) => {
      try {
        const result = await Model.deleteMany({});
        res.json({ deletedCount: result.deletedCount });
      } catch (error) {
        next(error);
      }
    }
  };
}

module.exports = createCrudController;
