const mongoose = require("mongoose");

const connectDb = () => {
  mongoose
    .connect("mongodb://localhost:27017/final_project")
    .then((result) => {
      console.log("connected");
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = { connectDb };
