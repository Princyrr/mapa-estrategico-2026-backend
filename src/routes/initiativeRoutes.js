const express = require("express");

const {
  getAllInitiatives,
  updateInitiative,
} = require("../controllers/initiativeController");

const router = express.Router();

router.get("/", getAllInitiatives);

router.put("/", updateInitiative);

module.exports = router;
