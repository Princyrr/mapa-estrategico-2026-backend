const Initiative = require("../models/Initiative");

const getAllInitiatives = async (req, res) => {
  try {
    const initiatives = await Initiative.find();
    res.json(initiatives);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateInitiative = async (req, res) => {
  try {
    const {
      initiativeId,
      completed = false,
      observation = "",
      link = "",
    } = req.body;

    const initiative = await Initiative.findOneAndUpdate(
      { initiativeId },
      {
        $set: {
          completed: Boolean(completed),
          observation,
          link,
        },
      },
      {
        new: true,
        upsert: true,
      },
    );

    return res.json(initiative);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllInitiatives,
  updateInitiative,
};
