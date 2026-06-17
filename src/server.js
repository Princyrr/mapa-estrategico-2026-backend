require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/database");
const initiativeRoutes = require("./routes/initiativeRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/initiatives", initiativeRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
