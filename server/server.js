require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const wishRoutes = require("./routes/wishRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/wishes", wishRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err));

app.get("/", (req, res) => {
  res.send("Birthday Wall API Running");
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});