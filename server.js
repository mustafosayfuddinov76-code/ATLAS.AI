require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "ATLAS AI",
    creator: "Mustafo Sayfiddinov",
    status: "online",
    message: "Welcome to ATLAS AI!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ATLAS AI running on port ${PORT}`);
});
