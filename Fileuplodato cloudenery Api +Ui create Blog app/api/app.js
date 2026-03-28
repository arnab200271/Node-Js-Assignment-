require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");

const Databaseconnection = require("./app/config/mongo");
const app = express();
Databaseconnection();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
const registerRouter = require("./app/router/userauthrouter");
const blogRouter = require("./app/router/blogRouter");
app.use("/api/v1", registerRouter);
app.use("/api/v1", blogRouter);
app.use(express.static(path.join(__dirname, "public")));
const PORT = 3434;
app.listen(PORT, () => {
  console.log("serever running on", PORT);
});
