const express = require("express");
const { connectDb } = require("./db");
const cors = require("cors");
const router = require("./router/designRouter");
const app = express();

connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/design", router);

app.listen(3000, () => {
  console.log("running");
});
