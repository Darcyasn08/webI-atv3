const path = require("path");
const dotenv = require("dotenv");
dotenv.config({
  quiet: true,
  path: path.resolve(__dirname, "..", ".env"),
});

const express = require("express");
const app = express();
const usersRoutes = require("./routes/user.routes");

const PORT = process.env.PORT;
const publicPath = path.join(__dirname, "..", "public");
const pagesPath = path.join(publicPath, "pages");
const assetsPath = path.join(publicPath, "assets");

app.use(express.json());

app.listen(PORT, function () {
  console.log(`porta ${PORT}`);
});

app.use("/", express.static(pagesPath));

app.use("/assets", express.static(assetsPath));

app.use("/users", usersRoutes);
