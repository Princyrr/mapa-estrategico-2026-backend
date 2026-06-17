require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./src/models/User");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Mongo conectado");

    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    await User.create({
      username: process.env.ADMIN_USERNAME,
      password: hash,
    });

    console.log("Admin criado com sucesso");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

createAdmin();
