const express = require("express");
const cors = require("cors");
const app = express();

app.use(
  cors({
    origin: "http://127.0.0.1:5000",
    methods: ["GET", "POST"],
    credentials: true,
  }),
);

app.get("/data", (req, res) => {
  res.json({
    name: "John Doe",
    favoriteFood: "Rice",
  });
});

app.listen(3000);
