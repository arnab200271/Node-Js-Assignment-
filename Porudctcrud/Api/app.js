const cors = require("cors");
require("dotenv").config();

const Databaseconnection = require("./app/config/moongose");
const express = require("express");
const app = express();
Databaseconnection();

app.use(cors());
app.use(express.json());
const productRouter = require("./app/router/productrouter");
app.use("/api/v1", productRouter);

const PORT = 2222;
app.listen(PORT, () => {
  console.log("server running successfully on", PORT);
});
